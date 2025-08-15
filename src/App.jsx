import React, { useState, useEffect } from 'react';
import CodeEditor from './components/CodeEditor';
import LanguageSelector from './components/LanguageSelector';
import ThemeToggle from './components/ThemeToggle';
import OutputConsole from './components/OutputConsole';
import axios from 'axios';

const App = () => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [output, setOutput] = useState('Press "Run Code" to see the output.');
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('dark'); // Default to dark theme

  // Load theme from localStorage on initial render
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.classList.toggle('dark', savedTheme === 'dark');
    } else {
      // If no theme saved, check system preference
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = prefersDark ? 'dark' : 'light';
      setTheme(initialTheme);
      document.body.classList.toggle('dark', initialTheme === 'dark');
    }
  }, []);

  // Update theme in localStorage and body class when theme changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const defaultCode = {
    python: `# Python Example\nprint("Hello, Python!")\ndef factorial(n):\n    if n == 0:\n        return 1\n    else:\n        return n * factorial(n-1)\n\nprint(f"Factorial of 5: {factorial(5)}")`,
    javascript: `// JavaScript Example\nconsole.log("Hello, JavaScript!");\n\nfunction fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nconsole.log("Fibonacci of 10:", fibonacci(10));`,
    java: `// Java Example\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n        int sum = 0;\n        for (int i = 1; i <= 5; i++) {\n            sum += i;\n        }\n        System.out.println("Sum of 1 to 5: " + sum);\n    }\n}`,
    cpp: `// C++ Example\n#include <iostream>\n\nint main() {\n    std::cout << "Hello, C++!" << std::endl;\n    int a = 10;\n    int b = 20;\n    int sum = a + b;\n    std::cout << "Sum: " << sum << std::endl;\n    return 0;\n}`
  };

  useEffect(() => {
    setCode(defaultCode[language]);
  }, [language]);

  const handleRunCode = async () => {
    setOutput('Running...');
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/execute', {
        code,
        language,
      });
      setOutput(response.data.output || 'No output generated.');
      if (response.data.error) {
        setOutput((prev) => `${prev}\n\nError: ${response.data.error}`);
      }
      if (response.data.executionTime) {
        setOutput((prev) => `${prev}\n\nExecution Time: ${response.data.executionTime}ms`);
      }
    } catch (error) {
      console.error('Error running code:', error);
      if (error.response) {
        setOutput(`Error: ${error.response.data.error || 'Server error'}\nStatus: ${error.response.status}`);
      } else if (error.request) {
        setOutput('Error: No response from server. Check if backend is running.');
      } else {
        setOutput(`Error: ${error.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearCode = () => {
    setCode(defaultCode[language]);
    setOutput('Press "Run Code" to see the output.');
  };

  return (
    <div className="flex flex-col h-screen p-4 font-sans antialiased bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 transition-all duration-300 ease-in-out">
      {/* Header */}
      <header className="flex items-center justify-between p-4 mb-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-colors duration-300">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 flex items-center">
          <span className="text-blue-600 dark:text-blue-400">Omkarunner.</span>code
          <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400 hidden sm:inline">
            html css js python c c++ react and many more etc
          </span>
        </h1>
        <div className="flex items-center space-x-4">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <LanguageSelector selectedLanguage={language} onSelectLanguage={setLanguage} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col lg:flex-row gap-4">
        {/* Code Editor Section */}
        <section className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 transition-colors duration-300">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Code Editor</h2>
            <div className="space-x-2">
              <button
                onClick={handleClearCode}
                className="px-5 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition-all duration-200 ease-in-out transform hover:scale-105 shadow-md"
              >
                Clear
              </button>
              <button
                onClick={handleRunCode}
                disabled={isLoading}
                className={`px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold transition-all duration-200 ease-in-out transform hover:scale-105 shadow-md
                  ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'}`}
              >
                {isLoading ? (
                  <svg className="animate-spin h-5 w-5 text-white inline-block mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : null}
                Run Code
              </button>
            </div>
          </div>
          <div className="flex-1 min-h-[300px] lg:min-h-0 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
            <CodeEditor
              code={code}
              onChange={setCode}
              language={language}
              theme={theme === 'dark' ? 'vs-dark' : 'vs-light'}
            />
          </div>
        </section>

        {/* Output Console Section */}
        <section className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 transition-colors duration-300">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Output Console</h2>
          <OutputConsole output={output} />
        </section>
      </main>
    </div>
  );
};

export default App;