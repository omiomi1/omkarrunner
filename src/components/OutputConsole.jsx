import React, { useEffect, useRef } from 'react';

const OutputConsole = ({ output }) => {
  const outputRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom when output changes
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div
      ref={outputRef}
      className="flex-1 w-full p-4 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 rounded-lg overflow-auto font-mono text-sm leading-relaxed border border-gray-200 dark:border-gray-700 shadow-inner transition-colors duration-300"
      style={{ whiteSpace: 'pre-wrap' }} /* Preserve whitespace and wrap long lines */
    >
      {output}
    </div>
  );
};

export default OutputConsole;