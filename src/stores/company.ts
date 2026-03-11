import { defineStore } from "pinia"

export const useCompanyStore = defineStore("company", {
  state: () => ({
    companies: [] as any[],
    currentCompany: null as any | null,
    isLoading: false,
  }),

  getters: {
    companyId: (state) => state.currentCompany?.id || null,
  },

  actions: {
    async fetchCompanies() {
      if (this.companies.length || this.isLoading) return;

      this.isLoading = true;
      try {
        // Bypass API - set mock companies
        const mockCompanies = [
          {
            id: 1,
            name: "Mock Company",
            uuid: "mock-company-uuid",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];

        this.companies = mockCompanies;

        if (!this.currentCompany && this.companies.length) {
          this.currentCompany = this.companies[0];
        }
      } finally {
        this.isLoading = false;
      }
    },

    setCurrentCompany(company: any) {
      this.currentCompany = company
    },

    addCompany(company: any) {
      this.companies.push(company);
      this.currentCompany = company;
    },

    reset() {
      this.companies = [];
      this.currentCompany = null;
      this.isLoading = false;
    },
  },
})
