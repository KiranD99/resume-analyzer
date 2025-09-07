export interface UploadResponse {
  success: boolean;
  analysis: any;
  message?: string;
}

export interface ApiError {
  message: string;
}

export const uploadResume = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('resume', file);

  const response = await fetch('/api/analyze', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Upload failed');
  }

  return response.json();
};

export const getAnalyses = async () => {
  const response = await fetch('/api/analyses');
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to fetch analyses');
  }

  return response.json();
};

export const getAnalysis = async (id: string) => {
  const response = await fetch(`/api/analyses/${id}`);
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to fetch analysis');
  }

  return response.json();
};
