const API_BASE_URL = 'http://localhost:8000'; // Use environment variables for production

const apiService = {
  refactorRepo: async (formData) => {
    const response = await fetch(`${API_BASE_URL}/refactor-repo`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Refactor failed');
    }
    return response.json();
  },
  fetchFileContent: async (sessionId, filePath) => {
    const response = await fetch(`${API_BASE_URL}/file-content/${sessionId}?file_path=${encodeURIComponent(filePath)}`);
    if (!response.ok) {
      throw new Error('Failed to fetch file content');
    }
    return response.json();
  }
};

export default apiService;