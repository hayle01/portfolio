"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  LinkIcon,
  Undo2,
  Redo2,
} from "lucide-react";
import { cn } from "@/lib/utils";

// The body field for Insights articles — replaces the old plain
// <textarea> so the admin writes formatted content directly instead of
// hand-typing Markdown. Stores/emits HTML; the article page renders it
// through the same `.editorial-prose` styles used here, so the editing
// view and the published view match.
export function RichTextEditor({
  content,
  onChange,
  placeholder = "Write the article…",
}: {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({ placeholder }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "editorial-prose prose prose-neutral max-w-none focus:outline-none min-h-[16rem] px-4 py-3",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) return null;

  function addLink() {
    const previousUrl = editor?.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL", previousUrl ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor?.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor?.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }

  const toolbarButtons: Array<{
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    onClick: () => void;
    isActive?: boolean;
  }> = [
    { label: "Bold", icon: Bold, onClick: () => editor.chain().focus().toggleBold().run(), isActive: editor.isActive("bold") },
    { label: "Italic", icon: Italic, onClick: () => editor.chain().focus().toggleItalic().run(), isActive: editor.isActive("italic") },
    { label: "Strikethrough", icon: Strikethrough, onClick: () => editor.chain().focus().toggleStrike().run(), isActive: editor.isActive("strike") },
    { label: "Heading 2", icon: Heading2, onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), isActive: editor.isActive("heading", { level: 2 }) },
    { label: "Heading 3", icon: Heading3, onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), isActive: editor.isActive("heading", { level: 3 }) },
    { label: "Bullet list", icon: List, onClick: () => editor.chain().focus().toggleBulletList().run(), isActive: editor.isActive("bulletList") },
    { label: "Numbered list", icon: ListOrdered, onClick: () => editor.chain().focus().toggleOrderedList().run(), isActive: editor.isActive("orderedList") },
    { label: "Quote", icon: Quote, onClick: () => editor.chain().focus().toggleBlockquote().run(), isActive: editor.isActive("blockquote") },
    { label: "Link", icon: LinkIcon, onClick: addLink, isActive: editor.isActive("link") },
  ];

  return (
    <div className="rounded-md border border-rule">
      <div className="flex flex-wrap items-center gap-1 border-b border-rule bg-paper-elevated p-1.5">
        {toolbarButtons.map(({ label, icon: Icon, onClick, isActive }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            aria-label={label}
            aria-pressed={isActive}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-soft-green hover:text-ink",
              isActive && "bg-ink text-paper hover:bg-ink hover:text-paper"
            )}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-rule" aria-hidden />
        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          aria-label="Undo"
          className="flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-soft-green hover:text-ink"
        >
          <Undo2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          aria-label="Redo"
          className="flex h-8 w-8 items-center justify-center rounded-md text-slate hover:bg-soft-green hover:text-ink"
        >
          <Redo2 className="h-4 w-4" />
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
