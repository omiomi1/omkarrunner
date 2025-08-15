import React from 'react';
import MonacoEditor from '@monaco-editor/react';

const CodeEditor = ({ code, onChange, language, theme }) => {
  return (
    <MonacoEditor
      height="100%"
      language={language}
      theme={theme}
      value={code}
      onChange={(newValue) => onChange(newValue)}
      options={{
        minimap: { enabled: false },
        lineNumbers: 'on',
        wordWrap: 'on',
        scrollBeyondLastLine: false,
        automaticLayout: true,
        fontSize: 16,
        fontFamily: 'Fira Code, monospace', // Professional monospace font
        // autoClosingBrackets: 'always', // Enable helpful editor features
        // autoClosingQuotes: 'always',
        // tabSize: 2,
        // insertSpaces: true,
      }}
    />
  );
};

export default CodeEditor;