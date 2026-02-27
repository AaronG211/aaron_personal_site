import { useEffect, useState } from 'react';
import { Settings, Save, X } from 'lucide-react';
import rawData from '../data/portfolioData.json';

const HIGHLIGHT_CLASS = 'editor-highlight-target';

const clearEditorHighlights = () => {
    document
        .querySelectorAll<HTMLElement>(`.${HIGHLIGHT_CLASS}`)
        .forEach((node) => node.classList.remove(HIGHLIGHT_CLASS));
};

const buildPathCandidates = (path: string) => {
    const candidates = [path];
    let current = path;

    while (current !== 'root') {
        const dotIndex = current.lastIndexOf('.');
        const bracketIndex = current.lastIndexOf('[');
        const splitIndex = Math.max(dotIndex, bracketIndex);

        if (splitIndex <= 0) break;
        current = current.slice(0, splitIndex);
        candidates.push(current);
    }

    if (!candidates.includes('root')) {
        candidates.push('root');
    }

    return candidates;
};

const JsonEditorNode = ({
    data,
    onChange,
    path,
    onFocusPath,
}: {
    data: any;
    onChange: (val: any) => void;
    path: string;
    onFocusPath: (path: string) => void;
}) => {
    if (typeof data === 'string') {
        if (data.length > 50 || data.includes('\n')) {
            return (
                <textarea
                    className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm mt-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary min-h-[80px]"
                    value={data}
                    onChange={e => onChange(e.target.value)}
                    onFocus={() => onFocusPath(path)}
                />
            );
        }
        return (
            <input
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm mt-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                value={data}
                onChange={e => onChange(e.target.value)}
                onFocus={() => onFocusPath(path)}
            />
        );
    }

    if (typeof data === 'number') {
        return (
            <input
                type="number"
                className="w-full bg-background border border-border rounded-md px-3 py-1.5 text-sm mt-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                value={data}
                onChange={e => onChange(Number(e.target.value))}
                onFocus={() => onFocusPath(path)}
            />
        );
    }

    if (typeof data === 'boolean') {
        return (
            <input
                type="checkbox"
                className="mt-2 w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                checked={data}
                onChange={e => onChange(e.target.checked)}
                onFocus={() => onFocusPath(path)}
            />
        );
    }

    if (Array.isArray(data)) {
        return (
            <div className="ml-2 border-l-2 pl-4 border-border mt-2 space-y-4">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="bg-card/50 p-3 rounded-lg border border-border/50 relative"
                        onMouseEnter={() => onFocusPath(`${path}[${index}]`)}
                    >
                        <span className="text-xs font-semibold text-muted-foreground uppercase absolute -top-2.5 bg-card px-2 pt-1 border border-border rounded-md">
                            Index {index}
                        </span>
                        <div className="mt-2">
                            <JsonEditorNode data={item} onChange={v => {
                                const newData = [...data];
                                newData[index] = v;
                                onChange(newData);
                            }} path={`${path}[${index}]`} onFocusPath={onFocusPath} />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (typeof data === 'object' && data !== null) {
        return (
            <div className="ml-2 border-l-2 pl-4 border-border mt-2 space-y-3">
                {Object.keys(data).map(key => (
                    <div key={key} onMouseEnter={() => onFocusPath(`${path}.${key}`)}>
                        <label className="text-sm font-semibold text-primary capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
                        <JsonEditorNode data={data[key]} onChange={v => {
                            onChange({ ...data, [key]: v });
                        }} path={`${path}.${key}`} onFocusPath={onFocusPath} />
                    </div>
                ))}
            </div>
        );
    }

    return null;
};

export function EditorDashboard() {
    const [isOpen, setIsOpen] = useState(false);
    const [editData, setEditData] = useState(rawData);
    const [isSaving, setIsSaving] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [activePath, setActivePath] = useState<string | null>(null);
    const isDevMode = Boolean((import.meta as any).env.DEV);

    useEffect(() => {
        if (!isDevMode) return;
        clearEditorHighlights();

        if (!isOpen || !activePath) return;

        const candidates = buildPathCandidates(activePath);
        for (const candidate of candidates) {
            const targets = document.querySelectorAll<HTMLElement>(`[data-editor-path="${candidate}"]`);
            if (targets.length > 0) {
                targets.forEach((target) => target.classList.add(HIGHLIGHT_CLASS));
                break;
            }
        }
    }, [activePath, isOpen, isDevMode]);

    useEffect(() => {
        if (!isDevMode) return;
        if (!isOpen) {
            clearEditorHighlights();
            setActivePath(null);
        }
    }, [isOpen, isDevMode]);

    useEffect(() => {
        if (!isDevMode || !isOpen) return;

        const refreshData = async () => {
            setIsRefreshing(true);
            try {
                const res = await fetch('/api/portfolio-data');
                if (!res.ok) return;
                const latest = await res.json();
                setEditData(latest);
            } catch {
                // Keep existing in-memory data if refresh fails.
            } finally {
                setIsRefreshing(false);
            }
        };

        refreshData();
    }, [isOpen, isDevMode]);

    // Only render if we are in Vite development mode
    if (!isDevMode) return null;

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const res = await fetch('/api/save-portfolio', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editData),
            });
            if (res.ok) {
                // We'll let Vite's HMR take over, but notify user
                console.log('Saved successfully');
            } else {
                alert('Failed to save data. Please check terminal logs.');
            }
        } catch (e) {
            alert('Error communicating with the local save API. Make sure Vite server is running.');
        }
        setIsSaving(false);
    };

    return (
        <>
            <button
                onClick={() => {
                    setIsOpen(true);
                    setActivePath('root');
                }}
                className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-2xl hover:scale-105 transition-transform z-[9999] flex items-center justify-center border-4 border-background"
                title="Edit Content (Local Only)"
            >
                <Settings size={28} />
            </button>

            {isOpen && (
                <div className="fixed inset-y-0 right-0 z-[10000] pointer-events-none flex justify-end">
                    <div className="pointer-events-auto w-[520px] max-w-[92vw] h-full bg-card border-l border-border overflow-y-auto flex flex-col shadow-2xl">
                        <div className="p-4 border-b border-border flex justify-between items-center sticky top-0 bg-card z-10">
                            <div>
                                <h2 className="text-xl font-bold flex items-center text-foreground">
                                    <Settings className="mr-2 h-5 w-5" /> Edit Portfolio Data
                                </h2>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Changes are saved locally to src/app/data/portfolioData.json
                                    {isRefreshing ? ' (syncing latest...)' : ''}
                                </p>
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving || isRefreshing}
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md flex items-center text-sm font-medium transition-colors"
                                >
                                    <Save size={16} className="mr-2" /> {isSaving ? 'Saving...' : 'Save Data'}
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="bg-muted hover:bg-muted/80 text-foreground p-2 rounded-md transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            <JsonEditorNode data={editData} onChange={setEditData} path="root" onFocusPath={setActivePath} />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
