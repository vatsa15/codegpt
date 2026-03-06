import { useState } from "react";

const CodeExplainForm = () => {
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setExplanation("");
    setError("");

    const formData = new FormData(e.target);
    const language = formData.get("language");
    const code = formData.get("code");

    try {
      const res = await fetch("http://localhost:3002/api/explain-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ language, code }),
      });

      const data = await res.json();

      if (res.ok) {
        setExplanation(data.explanation);
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Server not reachable.");
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-lg text-black">
      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-semibold">Language:</label>
        <select
          name="language"
          className="border rounded-lg p-2 w-full mb-4 bg-white text-black"
          required
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="c++">C++</option>
          <option value="ruby">Ruby</option>
          <option value="go">Go</option>
          <option value="c#">C#</option>
          <option value="rust">Rust</option>
          <option value="typescript">TypeScript</option>
        </select>

        <label className="block mb-2 font-semibold">Your Code:</label>
        <textarea
          name="code"
          required
          placeholder="Paste your code here..."
          className="border rounded-lg w-full p-3 font-mono text-sm bg-white text-black min-h-[150px]"
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-4 px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Explaining..." : "Explain Code"}
        </button>
      </form>

      {loading && <p className="bg-gray-200 mt-3 p-2 rounded">Thinking...</p>}

      {explanation && (
        <div className="mt-4 p-4 bg-green-100 border border-green-400 rounded text-black">
          <h2 className="font-bold mb-2">Explanation:</h2>
          <pre className="whitespace-pre-wrap">{explanation}</pre>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-100 border border-red-400 rounded text-black">
          <h2 className="font-bold mb-2">Error:</h2>
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default CodeExplainForm;
