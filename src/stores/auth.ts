import { defineStore } from "pinia";
import authService from "@/services/authService";
import { useCompanyStore } from "./company";
import type { User, LoginForm } from "@/types";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
    permissions: [] as string[],
    roles: [] as string[],
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async login(credentials: LoginForm) {
      try { 
        const response = await authService.login(credentials);

        if (response.data.requires_email_verification) {
          throw { type: "email_not_verified" };
        }

        if (response.data.requires_onboarding) {
          throw { type: "requires_onboarding" };
        }
      } catch (error) {
        throw error;
      }
    },

    async fetchUser() {
      try {
        // Bypass login - set mock user
        const mockUser = {
          id: 1,
          avatar: null,
          uuid: "mock-uuid-123",
          name: "Mock User",
          email: "mock@example.com",
          phone: "+1234567890",
          is_active: true,
          email_verified_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          roles: [{ id: 1, name: "Admin", guard_name: "web" }],
          permissions: ["*"]
        };

        this.user = mockUser;
        this.roles = mockUser.roles || [];
        this.permissions = mockUser.permissions || [];
      } catch (error) {
        this.resetState();
      }
    },

    async logout() {
      try {
        await authService.logout();
      } catch (error) {
        console.warn("Logout API failed:", error);
      } finally {
        const companyStore = useCompanyStore();
        companyStore.reset();
        this.resetState();
      }
    },

    resetState() {
      this.user = null;
      this.permissions = [];
      this.roles = [];
    },

    can(permissionName: string) {
      if (this.roles.includes("Admin") || this.roles.includes("Super Admin"))
        return true;
      return this.permissions.includes(permissionName);
    },

    hasRole(roleName: string) {
      return this.roles.includes(roleName);
    },
  },
});
