import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk<any[], void, { rejectValue: string }>(
    "users/fetchData",
    async (_, { rejectWithValue }) => {
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            if (!res.ok) throw new Error("Failed to load data");
            return await res.json();
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return rejectWithValue(message);
        }
    }
);

const initialState = {
    items: [] as any[],
    status: "idle",
    error: null as string | null,
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        clearError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchData.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchData.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchData.rejected, (state, action) => {
                state.status = "failed";
                state.error = (action.payload as string | undefined) ?? action.error.message ?? "Unknown error";
            });
    },
});

export default userSlice.reducer;
