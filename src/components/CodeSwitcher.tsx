import CodeBlock from "@theme/CodeBlock";
import React, { useEffect, useState } from "react";

interface CodeSwitcherProps {
  php: string;
  go: string;
  js: string;
  curl?: string;
}

const CodeSwitcher: React.FC<CodeSwitcherProps> = ({ php, go, js, curl }) => {
  const [selectedLang, setSelectedLang] = useState<"php" | "go" | "js" | "curl">(() => {
    const saved = localStorage.getItem("codeSwitcherLang");
    const validLangs = ["php", "go", "js", "curl"];
    if (saved && validLangs.includes(saved)) {
      return saved as "php" | "go" | "js" | "curl";
    }
    return curl ? "curl" : "js";
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem("codeSwitcherLang", selectedLang);
  }, [selectedLang]);

  const languages = [
    ...(curl ? [{ key: "curl", label: "cURL", code: curl }] : []),
    { key: "js", label: "JavaScript", code: js },
    { key: "php", label: "PHP", code: php },
    { key: "go", label: "Go", code: go },
  ];

  const selectedCode =
    languages.find((lang) => lang.key === selectedLang)?.code || "";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(selectedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className="my-4">
      <div className="flex justify-between items-center mb-2">
        <select
          value={selectedLang}
          onChange={(e) =>
            setSelectedLang(e.target.value as "php" | "go" | "js" | "curl")
          }
          className="px-3 py-1 text-sm font-medium rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          {languages.map((lang) => (
            <option key={lang.key} value={lang.key}>
              {lang.label}
            </option>
          ))}
        </select>
        <button
          onClick={copyToClipboard}
          className="px-3 py-1 text-sm font-medium rounded-md bg-blue-500 text-white hover:bg-blue-600 transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <CodeBlock language={selectedLang}>{selectedCode}</CodeBlock>
    </div>
  );
};

export default CodeSwitcher;
