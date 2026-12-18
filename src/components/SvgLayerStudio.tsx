import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CloudUpload,
  Download,
  Eye,
  EyeOff,
  Layers,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { SVG_TEMPLATE_PRESETS } from '../data/instituteData';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  downloadSvgFile,
  inspectSvgLayers,
  moveSvgLayer,
  sanitizeSvgMarkup,
  toggleSvgLayerVisibility,
  updateSvgLayerColor,
  updateSvgTextContent,
} from '../utils/svgLayers';
import { generateSafeDocId, VALIDATION_LIMITS } from '../utils/validation';

interface SavedSvgRecord {
  id: string;
  title: string;
  prompt: string;
  svgMarkup: string;
  sourceType: 'template' | 'nano_banana_3';
}

export function SvgLayerStudio() {
  const { user, authReady, signInWithGoogle, authBusy } = useAuth();

  const [selectedPresetId, setSelectedPresetId] = useState(SVG_TEMPLATE_PRESETS[0].id);
  const [title, setTitle] = useState(SVG_TEMPLATE_PRESETS[0].title);
  const [svgMarkup, setSvgMarkup] = useState(() =>
    sanitizeSvgMarkup(SVG_TEMPLATE_PRESETS[0].svgMarkup)
  );
  const [sourceType, setSourceType] = useState<'template' | 'nano_banana_3'>('template');

  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:3' | '16:9'>('4:3');
  const [generating, setGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [savedProjects, setSavedProjects] = useState<SavedSvgRecord[]>([]);
  const [editorTab, setEditorTab] = useState<'layers' | 'text'>('layers');

  const parsed = useMemo(() => inspectSvgLayers(svgMarkup), [svgMarkup]);

  useEffect(() => {
    if (!authReady || !user) {
      setSavedProjects([]);
      return;
    }

    const q = query(
      collection(db, 'svgProjects'),
      where('ownerId', '==', user.uid),
      orderBy('updatedAt', 'desc'),
      limit(12)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: SavedSvgRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title ?? 'Untitled Graphic'),
            prompt: String(data.prompt ?? ''),
            svgMarkup: sanitizeSvgMarkup(String(data.svgMarkup ?? '')),
            sourceType: data.sourceType === 'nano_banana_3' ? 'nano_banana_3' : 'template',
          };
        });
        setSavedProjects(items);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'svgProjects');
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, user]);

  const handleLoadPreset = (presetId: string) => {
    const preset = SVG_TEMPLATE_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    setSelectedPresetId(preset.id);
    setTitle(preset.title);
    setSvgMarkup(sanitizeSvgMarkup(preset.svgMarkup));
    setSourceType('template');
    setApiError(null);
    setSaveNotice(null);
  };

  const handleGenerateLayeredSvg = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 4 || trimmed.length > VALIDATION_LIMITS.svgPromptMax) {
      setApiError('Enter a graphic description between 4 and 400 characters.');
      return;
    }

    setGenerating(true);
    setApiError(null);
    setSaveNotice(null);

    try {
      const response = await fetch('/api/svg-layers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed, aspectRatio }),
      });
      const payload = (await response.json()) as { svgMarkup?: string; error?: string };

      if (!response.ok || !payload.svgMarkup) {
        setApiError(payload.error || 'Unable to generate layered SVG graphic.');
        return;
      }

      const cleanSvg = sanitizeSvgMarkup(payload.svgMarkup);
      if (!cleanSvg) {
        setApiError('The returned SVG could not be parsed safely.');
        return;
      }

      setSvgMarkup(cleanSvg);
      setTitle(trimmed.slice(0, 60));
      setSourceType('nano_banana_3');
      setSaveNotice('Layered SVG graphic ready for editing.');
    } catch (error: unknown) {
      setApiError(
        error instanceof Error ? error.message : 'Network error while generating graphic.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveToCloud = async () => {
    if (!user) return;
    const cleanTitle = title.trim().slice(0, VALIDATION_LIMITS.svgTitleMax) || 'Institute Graphic';
    if (cleanTitle.length < VALIDATION_LIMITS.svgTitleMin) {
      setSaveNotice('Please enter a title of at least 2 characters before saving.');
      return;
    }
    if (svgMarkup.length > 119000) {
      setSaveNotice('This SVG exceeds the 120KB cloud storage limit.');
      return;
    }

    setSaving(true);
    setSaveNotice(null);
    const id = generateSafeDocId('svg');
    const path = `svgProjects/${id}`;
    try {
      await setDoc(doc(db, 'svgProjects', id), {
        id,
        ownerId: user.uid,
        title: cleanTitle,
        prompt: prompt.trim().slice(0, VALIDATION_LIMITS.svgPromptMax),
        svgMarkup,
        sourceType,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSaveNotice('Saved to your Google-synced institute graphics library.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch (wrapped) {
        setSaveNotice(
          wrapped instanceof Error ? wrapped.message : 'Could not save graphic to Firestore.'
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSaved = async (projectId: string) => {
    const path = `svgProjects/${projectId}`;
    try {
      await deleteDoc(doc(db, 'svgProjects', projectId));
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch (wrapped) {
        console.error(wrapped);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Preset Bar + Custom Nano Banana 3 Generator */}
      <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-6">
        <div className="space-y-4 border-b border-[#E6EEF5] pb-5">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#0F2438]">
              Institute Editable Layered Graphics Studio
            </h2>
            <p className="text-sm text-[#425669]">
              Customize institute emblems, completion certificates, and campus notices—toggle{' '}
              <code className="font-mono text-xs bg-[#F0F6FA] px-1.5 py-0.5 rounded">&lt;g&gt;</code>{' '}
              layers, reorder depth, edit text live, restyle colors, and export clean{' '}
              <code className="font-mono text-xs bg-[#F0F6FA] px-1.5 py-0.5 rounded">.svg</code> files.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SVG_TEMPLATE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleLoadPreset(preset.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border whitespace-nowrap ${
                  selectedPresetId === preset.id && sourceType === 'template'
                    ? 'bg-[#0277B5] text-white border-[#0277B5]'
                    : 'bg-[#F7FAFD] text-[#283E52] border-[#D8E4EE] hover:bg-[#EAF6FC]'
                }`}
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleGenerateLayeredSvg} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 space-y-1.5">
            <label htmlFor="svg-prompt" className="block text-xs font-semibold text-[#0F2438]">
              Generate Custom Layered Graphic (Nano Banana 3)
            </label>
            <input
              id="svg-prompt"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              maxLength={VALIDATION_LIMITS.svgPromptMax}
              placeholder="e.g., Bridal makeup workshop badge with sky blue crest and title banner"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] placeholder:text-[#708599] focus:outline-none focus:border-[#0277B5]"
            />
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="svg-aspect" className="block text-xs font-semibold text-[#0F2438]">
              Aspect Ratio
            </label>
            <select
              id="svg-aspect"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as '1:1' | '4:3' | '16:9')}
              className="w-full px-3 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
            >
              <option value="4:3">4:3 Standard</option>
              <option value="1:1">1:1 Emblem</option>
              <option value="16:9">16:9 Banner</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              disabled={generating}
              className="w-full px-4 py-2.5 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {generating ? 'Generating Layers...' : 'Generate Layered SVG'}
            </button>
          </div>
        </form>

        {apiError && (
          <div
            role="alert"
            className="p-4 rounded-lg border border-[#F0C6C8] bg-[#FDF4F4] text-sm text-[#9E1C22]"
          >
            {apiError}
          </div>
        )}

        {saveNotice && (
          <div
            role="status"
            className="p-3.5 rounded-lg border border-[#B8DCF0] bg-[#EAF6FC] text-sm text-[#0277B5]"
          >
            {saveNotice}
          </div>
        )}
      </div>

      {/* Main Editor Split: Live Sanitized SVG Canvas + Layer/Text Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Canvas Preview */}
        <div className="lg:col-span-7 bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <label htmlFor="svg-title-input" className="sr-only">
                Graphic Title
              </label>
              <input
                id="svg-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={VALIDATION_LIMITS.svgTitleMax}
                className="w-full font-display text-lg font-semibold text-[#0F2438] bg-[#F7FAFD] border border-[#D8E4EE] rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#0277B5]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleLoadPreset(selectedPresetId)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#283E52] border border-[#C6D7E6] rounded-lg hover:bg-[#F0F6FA] transition-colors"
                title="Reset current template"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>

              <button
                type="button"
                onClick={() => downloadSvgFile(svgMarkup, title)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Export .svg
              </button>
            </div>
          </div>

          {/* Mounted DOMPurify-sanitized SVG Preview */}
          <div
            data-testid="svg-preview-canvas"
            className="w-full min-h-[320px] rounded-xl border border-[#D8E4EE] bg-[#F3F8FC] p-4 flex items-center justify-center overflow-hidden"
            dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(svgMarkup) }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6EEF5]">
            <p className="text-xs text-[#5B7083] font-mono tabular-nums">
              {parsed.layers.length} layers · {parsed.texts.length} editable text nodes
            </p>

            {user ? (
              <button
                type="button"
                onClick={handleSaveToCloud}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0277B5] border border-[#0095DA]/40 bg-[#EAF6FC] rounded-lg hover:bg-[#DCEFF9] disabled:opacity-60 transition-colors"
              >
                <CloudUpload className="w-3.5 h-3.5" />
                {saving ? 'Saving...' : 'Save to Cloud Library'}
              </button>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                disabled={authBusy}
                className="text-xs font-medium text-[#0277B5] hover:underline"
              >
                Sign in with Google to save designs to cloud
              </button>
            )}
          </div>
        </div>

        {/* Layer & Text Inspector */}
        <div className="lg:col-span-5 bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-3 border-b border-[#E6EEF5] pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2438]">
              <Layers className="w-4 h-4 text-[#0277B5]" />
              <span>Inspector</span>
            </div>

            <div className="inline-flex p-1 bg-[#EAF2F8] rounded-lg">
              <button
                type="button"
                onClick={() => setEditorTab('layers')}
                className={`px-3 py-1 text-xs font-medium rounded-md ${
                  editorTab === 'layers' ? 'bg-white text-[#0F2438]' : 'text-[#425669]'
                }`}
              >
                Layers ({parsed.layers.length})
              </button>
              <button
                type="button"
                onClick={() => setEditorTab('text')}
                className={`px-3 py-1 text-xs font-medium rounded-md ${
                  editorTab === 'text' ? 'bg-white text-[#0F2438]' : 'text-[#425669]'
                }`}
              >
                Text Copy ({parsed.texts.length})
              </button>
            </div>
          </div>

          {editorTab === 'layers' ? (
            <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
              {parsed.layers.length === 0 ? (
                <p className="text-sm text-[#5B7083] py-4">
                  No <code className="font-mono text-xs">&lt;g&gt;</code> layers detected in this
                  SVG.
                </p>
              ) : (
                parsed.layers.map((layer) => (
                  <div
                    key={`${layer.id}-${layer.index}`}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#E2ECF4] bg-[#F7FAFD]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#0F2438] truncate">{layer.label}</p>
                      <p className="text-xs font-mono text-[#5B7083] truncate">#{layer.id}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <label className="sr-only" htmlFor={`layer-color-${layer.index}`}>
                        Color for {layer.label}
                      </label>
                      <input
                        id={`layer-color-${layer.index}`}
                        type="color"
                        value={layer.primaryColor}
                        onChange={(e) =>
                          setSvgMarkup((prev) =>
                            updateSvgLayerColor(prev, layer.index, e.target.value)
                          )
                        }
                        title={`Change color for ${layer.label}`}
                        className="w-7 h-7 rounded border border-[#C6D7E6] cursor-pointer bg-white p-0.5"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setSvgMarkup((prev) => toggleSvgLayerVisibility(prev, layer.index))
                        }
                        aria-label={`${layer.visible ? 'Hide' : 'Show'} ${layer.label}`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#D8E4EE] bg-white text-[#283E52] hover:bg-[#EAF6FC]"
                      >
                        {layer.visible ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-[#8396A8]" />
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={layer.index === 0}
                        onClick={() =>
                          setSvgMarkup((prev) => moveSvgLayer(prev, layer.index, 'up'))
                        }
                        aria-label={`Move ${layer.label} backward`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#D8E4EE] bg-white text-[#283E52] hover:bg-[#EAF6FC] disabled:opacity-40"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        disabled={layer.index === parsed.layers.length - 1}
                        onClick={() =>
                          setSvgMarkup((prev) => moveSvgLayer(prev, layer.index, 'down'))
                        }
                        aria-label={`Move ${layer.label} forward`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#D8E4EE] bg-white text-[#283E52] hover:bg-[#EAF6FC] disabled:opacity-40"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {parsed.texts.length === 0 ? (
                <p className="text-sm text-[#5B7083] py-4">
                  No <code className="font-mono text-xs">&lt;text&gt;</code> elements in this
                  graphic.
                </p>
              ) : (
                parsed.texts.map((textItem) => (
                  <div key={textItem.index} className="space-y-1.5">
                    <label
                      htmlFor={`svg-text-${textItem.index}`}
                      className="block text-xs font-medium text-[#425669]"
                    >
                      {textItem.layerLabel} · Text #{textItem.index + 1}
                    </label>
                    <input
                      id={`svg-text-${textItem.index}`}
                      type="text"
                      value={textItem.content}
                      onChange={(e) =>
                        setSvgMarkup((prev) =>
                          updateSvgTextContent(prev, textItem.index, e.target.value)
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-[#F7FAFD] border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
                    />
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Saved Cloud Projects (Authenticated Users) */}
      {user && savedProjects.length > 0 && (
        <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#0F2438]">
            Your Saved Cloud Graphics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedProjects.map((item) => (
              <div
                key={item.id}
                className="border border-[#E2ECF4] rounded-lg p-4 flex items-center justify-between gap-3 bg-[#F7FAFD]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0F2438] truncate">{item.title}</p>
                  <p className="text-xs font-mono text-[#5B7083]">
                    {item.sourceType === 'nano_banana_3' ? 'Generated' : 'Template'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setTitle(item.title);
                      setSvgMarkup(item.svgMarkup);
                      setSourceType(item.sourceType);
                    }}
                    className="px-2.5 py-1.5 text-xs font-medium text-[#0277B5] border border-[#D8E4EE] bg-white rounded-md hover:bg-[#EAF6FC]"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    aria-label={`Delete saved graphic ${item.title}`}
                    className="p-1.5 text-[#C81E24] border border-[#D8E4EE] bg-white rounded-md hover:bg-[#FDF4F4]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
