const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response:', text.substring(0, 200));
        throw new Error(`Server returned non-JSON response. Status: ${response.status}`);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      console.error('URL:', url);
      console.error('Config:', config);
      throw error;
    }
  }

  async getProfessionals() {
    return this.request('/professionals');
  }

  async getProfessional(id) {
    return this.request(`/professionals/${id}`);
  }

  async createProfessional(professional) {
    return this.request('/professionals', {
      method: 'POST',
      body: JSON.stringify(professional),
    });
  }

  async updateProfessional(id, professional) {
    return this.request(`/professionals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(professional),
    });
  }

  async getDemands() {
    return this.request('/demands');
  }

  async getDemand(id) {
    return this.request(`/demands/${id}`);
  }

  async createDemand(demand) {
    return this.request('/demands', {
      method: 'POST',
      body: JSON.stringify(demand),
    });
  }

  async updateDemand(id, demand) {
    return this.request(`/demands/${id}`, {
      method: 'PUT',
      body: JSON.stringify(demand),
    });
  }

  async deleteDemand(id) {
    return this.request(`/demands/${id}`, {
      method: 'DELETE',
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async createProposal(proposal) {
    return this.request('/proposals', {
      method: 'POST',
      body: JSON.stringify(proposal),
    });
  }

  async getProposalsByDemand(demandId) {
    return this.request(`/proposals/demand/${demandId}`);
  }

  async updateProposal(id, updates) {
    return this.request(`/proposals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async getProposalsByUser(userId) {
    return this.request(`/proposals/user/${userId}`);
  }

  async getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  async updateUserProfile(profileData) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }
}

export const apiClient = new ApiClient();

