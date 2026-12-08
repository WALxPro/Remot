"use client";

import dynamic from "next/dynamic";
import { Controller, useFormContext } from "react-hook-form";

import { AdminCard } from "@/components/admin/ui/AdminCard";

const Editor = dynamic(
  () =>
    import("@tinymce/tinymce-react").then(
      (module) => module.Editor
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[550px] items-center justify-center rounded-xl border border-foreground/10 bg-foreground/5">
        <p className="text-sm text-foreground/50">
          Loading editor...
        </p>
      </div>
    ),
  }
);

function isReadableOnDarkBackground(color) {
  const sample = document.createElement("span");
  sample.style.color = color;
  sample.hidden = true;
  document.body.append(sample);

  const match = getComputedStyle(sample).color.match(/\d+(?:\.\d+)?/g);
  sample.remove();

  if (!match || match.length < 3) {
    return true;
  }

  const [red, green, blue] = match.map(Number);
  const luminance =
    (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;

  return luminance >= 0.35;
}

function trimTrailingUrlPunctuation(value) {
  let url = value;

  while (/[.,!?;:]$/.test(url)) {
    url = url.slice(0, -1);
  }

  for (const [closing, opening] of [
    [")", "("],
    ["]", "["],
    ["}", "{"],
  ]) {
    while (
      url.endsWith(closing) &&
      url.split(closing).length > url.split(opening).length
    ) {
      url = url.slice(0, -1);
    }
  }

  return url;
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      Boolean(url.hostname)
    );
  } catch {
    return false;
  }
}

function getPastedTextColor(element, root) {
  for (
    let current = element;
    current;
    current = current.parentElement
  ) {
    if (current.style.color) {
      return current.style.color;
    }

    if (current === root) {
      break;
    }
  }

  return "";
}

function linkifyPastedText(root) {
  const textNodes = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT
  );
  const nodes = [];

  while (textNodes.nextNode()) {
    nodes.push(textNodes.currentNode);
  }

  nodes.forEach((textNode) => {
    const parent = textNode.parentElement;

    if (!parent || parent.closest("a, code, pre")) {
      return;
    }

    const pattern = /https?:\/\/[^\s<>"']+/gi;
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;
    let match;
    let changed = false;

    while ((match = pattern.exec(textNode.data)) !== null) {
      const url = trimTrailingUrlPunctuation(match[0]);

      if (!isHttpUrl(url)) {
        continue;
      }

      const urlEnd = match.index + url.length;
      const color = getPastedTextColor(parent, root);
      fragment.append(
        document.createTextNode(textNode.data.slice(lastIndex, match.index))
      );

      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.textContent = url;
      if (color) {
        link.style.color = color;
      }
      fragment.append(link);
      fragment.append(
        document.createTextNode(
          textNode.data.slice(urlEnd, match.index + match[0].length)
        )
      );

      lastIndex = match.index + match[0].length;
      changed = true;
    }

    if (changed) {
      fragment.append(
        document.createTextNode(textNode.data.slice(lastIndex))
      );
      textNode.parentNode.replaceChild(fragment, textNode);
    }
  });
}

function normalizePastedContent(_editor, args) {
  const elements = [args.node, ...args.node.querySelectorAll("*")];

  elements.forEach((element) => {
    element.style.removeProperty("background");
    element.style.removeProperty("background-color");
    element.style.removeProperty("background-image");
    element.removeAttribute("background");
    element.removeAttribute("bgcolor");

    const color = element.style.color;

    if (color && !isReadableOnDarkBackground(color)) {
      element.style.removeProperty("color");
    }
  });

  linkifyPastedText(args.node);
}

const EDITOR_CONFIG = {
  // Editor layout
  height: 500,
  min_height: 500,
  max_height: 1000,
  width: "100%",

  menubar: false,
  branding: false,
  statusbar: true,

  // Editor appearance
  skin: "oxide-dark",

  content_css: "dark",

  body_class: "blog-content",

  // Plugins
  plugins: [
    "lists",
    "link",
    "autolink",
    "image",
    "table",
    "code",
    "wordcount",
    "fullscreen",
    "autoresize",
  ],

  // Toolbar
  toolbar:
    "undo redo | blocks fontfamily fontsize | " +
    "bold italic underline strikethrough | " +
    "forecolor backcolor | " +
    "alignleft aligncenter alignright alignjustify | " +
    "bullist numlist outdent indent | " +
    "lineheight blockquote | " +
    "link unlink image table | " +
    "pastetext removeformat | code fullscreen",

  toolbar_mode: "sliding",
  toolbar_location: "top",

  // Block formats
  block_formats:
    "Paragraph=p;" +
    "Heading 2=h2;" +
    "Heading 3=h3;" +
    "Heading 4=h4;" +
    "Heading 5=h5;" +
    "Heading 6=h6;" +
    "Preformatted=pre",

  // Font families
  font_family_formats:
    "Arial=Arial,Helvetica,sans-serif;" +
    "Calibri=Calibri,Arial,sans-serif;" +
    "Georgia=Georgia,serif;" +
    "Helvetica=Helvetica,Arial,sans-serif;" +
    "Times New Roman=Times New Roman,serif;" +
    "Verdana=Verdana,sans-serif;" +
    "Tahoma=Tahoma,sans-serif;" +
    "Courier New=Courier New,monospace;" +
    "Roboto=Roboto,Arial,sans-serif;" +
    "Poppins=Poppins,Arial,sans-serif",

  // Font sizes
  font_size_formats:
    "10px 12px 14px 16px 18px 20px 22px " +
    "24px 26px 28px 30px 32px 36px 40px " +
    "48px 56px 64px 72px",

  // Line spacing
  line_height_formats:
    "1 1.2 1.4 1.5 1.6 1.8 2 2.5 3",

  placeholder: "Start writing your blog content...",

  // Rich text clipboard
  paste_as_text: false,
  paste_merge_formats: false,
  paste_remove_styles_if_webkit: false,
  paste_block_drop: true,

  smart_paste: true,

  // Adapt pasted content to website theme
  paste_postprocess: normalizePastedContent,

  // Preserve original URLs
  convert_urls: false,

  // Hyperlinks
  link_default_protocol: "https",
  link_assume_external_targets: "https",
  link_context_toolbar: true,

  // Images
  paste_data_images: false,
  automatic_uploads: false,

  image_dimensions: true,
  image_description: true,
  image_caption: true,
  image_advtab: true,

  images_file_types: "jpg,jpeg,png,webp",

  // Table formatting
  table_advtab: true,
  table_row_advtab: true,
  table_cell_advtab: true,
  table_style_by_css: true,

  // HTML output
  schema: "html5",

  // Block unsafe or unnecessary elements
  invalid_elements:
    "script,iframe,object,embed,form,input," +
    "textarea,select,style,link,meta,base",

  autoresize_bottom_margin: 24,

  // Editor-only appearance
  content_style: `
    html {
      background-color: #0c0c12;
      color-scheme: dark;
    }

    body.blog-content {
      background-color: #0c0c12;
      color: #e4e4e7;
      caret-color: #ffffff;

      padding: 24px;
      margin: 0;

      box-sizing: border-box;

      --article-link-color: #fa32be;
    }

    body.blog-content :where(a) {
      color: var(--article-link-color);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    body.blog-content :where(img) {
      max-width: 100%;
      height: auto;
    }

    body.blog-content :where(table) {
      max-width: 100%;
      border-collapse: collapse;
    }

    body.blog-content[data-mce-placeholder]:not(.mce-visualblocks)::before {
      color: #71717a;
      left: 24px;
      right: 24px;
    }

    ::selection {
      background-color: #52525b;
      color: #ffffff;
    }

    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }

    ::-webkit-scrollbar-track {
      background: #0c0c12;
    }

    ::-webkit-scrollbar-thumb {
      background: #3f3f46;
      border-radius: 8px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: #52525b;
    }
  `,
};

export function BlogEditor() {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <AdminCard className="min-w-0 space-y-4">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Blog Content

          <span className="ml-1 text-brand-primary">
            *
          </span>
        </h2>

        <p className="mt-2 text-sm text-foreground/50">
          Write or paste your article and format it using
          the editor below.
        </p>
      </div>

      <div className="min-w-0 overflow-hidden rounded-xl border border-foreground/10">
        <Controller
          name="content"
          control={control}
          render={({ field }) => (
            <Editor
              id="blog-content"
              apiKey={
                process.env.NEXT_PUBLIC_TINYMCE_API_KEY
              }
              cloudChannel="8"
              value={field.value ?? ""}
              onEditorChange={field.onChange}
              onBlur={field.onBlur}
              init={EDITOR_CONFIG}
            />
          )}
        />
      </div>

      {errors.content && (
        <p role="alert" className="text-xs text-red-400">
          {errors.content.message}
        </p>
      )}
    </AdminCard>
  );
}
