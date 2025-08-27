export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RefreshRequest {
    refreshToken: string;
}

export interface UpdateAvatarRequest {
    file: Blob;
}

export enum RepoVisibility {
    Public = "public",
    Private = "private",
}

export interface CreateRepoRequest {
    name: string;
    visibility: RepoVisibility;
}
