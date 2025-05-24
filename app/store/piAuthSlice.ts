/* eslint-disable @typescript-eslint/no-explicit-any */
// store/piAuthSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { APIKey, AuthResult } from '../types/piAuth';
import { axiosClient } from '../lib/axiosClient';
import { IUser } from '../models/User';
interface PiAuthState {
  authResult: AuthResult | null;
  user: IUser | null;
  apikey: APIKey | null;
  loading: boolean;
  error: string | null;
}

const initialState: PiAuthState = {
  authResult: null,
  user: null,
  apikey: null,
  loading: false,
  error: null,
};


// Async thunk to call the server logout endpoint
export const logoutFromServer = createAsyncThunk<void, void, { rejectValue: string }>(
  'piAuth/logoutFromServer',
  async (_, { rejectWithValue }) => {
    try {
     const response = await axiosClient.get('/api/auth/signout'); // Assumes you're clearing the cookie here
      if (typeof window === 'undefined') return undefined; // ✅ SSR guard

    localStorage.removeItem('piAuth');
     return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Logout failed');
    }
  }
);


// Async thunk to call the server create api key endpoint// Async thunk to call the server create API key endpoint
export const createApiKey = createAsyncThunk<
{ apikey: APIKey; userId: string },  //  expected return
string,                           //  input argument (userId)
{ rejectValue: string }           //  error type
>(
'piAuth/apiKey/create',
async (userId, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post('/api/auth/keys', {
      userId: userId
    });
       console.log(response.data.apiKey.key);
    return {
      apikey: response.data.apiKey,
      userId: response.data.apiKey.userId
    };
  } catch (error: any) {
    return rejectWithValue(error.message || 'API key creation failed');
  }
}
);


interface RegenerateApiKeyArgs {
  userId: string;
  oldKey: string;
}
interface deactivateApiKeyArgs {
  userId: string;
  key: string;
}
export const regenerateApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },       // ✅ return type
  RegenerateApiKeyArgs,                     // ✅ input argument
  { rejectValue: string }                   // ✅ error handling
>(
  'piAuth/apiKey/regenerate',
  async ({ userId, oldKey }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.put(`/api/auth/keys`,{
        userId: userId,
        oldKey: oldKey
      });

      return {
        apikey: response.data.apiKey as APIKey,
        userId: response.data.apiKey.userId as string,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key regeneration failed');
    }
  }
);


export const activateApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },       // ✅ return type
  deactivateApiKeyArgs,                     // ✅ input argument
  { rejectValue: string }                   // ✅ error handling
>(
  'piAuth/apiKey/activate',
  async ({ userId, key }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.patch(`/api/auth/keys/activate`,{
        userId: userId,
        key: key
      });

      return {
        apikey: response.data.apiKey as APIKey,
        userId: response.data.apiKey.userId as string,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key regeneration failed');
    }
  }
);
export const deactivateApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },       // ✅ return type
  deactivateApiKeyArgs,                     // ✅ input argument
  { rejectValue: string }                   // ✅ error handling
>(
  'piAuth/apiKey/deactivate',
  async ({ userId, key }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.patch(`/api/auth/keys`,{
        userId: userId,
        key: key
      });
      return {
        apikey: response.data.apiKey as APIKey,
        userId: response.data.apiKey.userId as string,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key regeneration failed');
    }
  }
);

export const authenticateWithPi = createAsyncThunk<
  { authResult: AuthResult; user: IUser, apikey: APIKey | null }, // expected return type
  void,
  { rejectValue: string }
>('piAuth/authenticate', async (_, { rejectWithValue }) => {
  try {
    if (!window.Pi) throw new Error('Pi Network SDK not loaded');

    const authResult = await window.Pi.authenticate(
      ['payments', 'username', 'wallet_address'],
      async function (payment: any) {
        console.log('Incomplete payment:', payment);
      }
    );
   
    const response = await axiosClient.post('/api/auth/register', { authResult });
     console.log(response.data);
    if (response.data.uid){
      const apiKey =  await axiosClient.get(`/api/auth/keys/byuserId/${response.data.userId}`);
      console.log(apiKey.data.apiKey);

          return { authResult: authResult as AuthResult, user: response.data as IUser, apikey: apiKey.data.apiKey as APIKey };

  }else{
        return { authResult: authResult as AuthResult, user: response.data as IUser, apikey: null };

  }


  } catch (error: any) {
    return rejectWithValue(error.message || 'Authentication failed');
  }
});


const piAuthSlice = createSlice({
  name: 'piAuth',
  initialState,
  reducers: {
    logout: (state) => {
      state.authResult = null;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(authenticateWithPi.pending, (state) => {
        state.loading = true;
        state.error = null;
      }).addCase(authenticateWithPi.fulfilled, (state, action: PayloadAction<{ authResult: AuthResult; user: IUser; apikey: APIKey | null}>) => {
        state.loading = false;
        state.authResult = action.payload.authResult;
        state.user = action.payload.user;
        state.apikey = action.payload.apikey;
      })
      .addCase(authenticateWithPi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unknown error';
      }).addCase(logoutFromServer.fulfilled, (state) => {
        state.authResult = null;
        state.user = null;
        state.apikey = null;
        state.loading = false;
        state.error = null;
      })
      .addCase(logoutFromServer.rejected, (state, action) => {
        state.error = action.payload || 'Logout failed';
      }).addCase(createApiKey.fulfilled, (state, action) => {
        console.log(action.payload);
        state.loading = false;
        state.apikey = action.payload.apikey;
      }).addCase(createApiKey.rejected, (state, action) => {
         state.loading = false;
         state.error = action.payload || 'Api key creation error';
      }).addCase(createApiKey.pending, (state) => {
        state.loading = true;
        state.error = null;
      }).addCase(regenerateApiKey.fulfilled, (state, action) => {
        console.log(action.payload);
        state.loading = false;
        state.apikey = action.payload.apikey;
      }).addCase(regenerateApiKey.rejected, (state, action) => {
         state.loading = false;
         state.error = action.payload || 'Api key creation error';
      }).addCase(regenerateApiKey.pending, (state) => {
        state.loading = true;
        state.error = null;
      }).addCase(deactivateApiKey.fulfilled, (state, action) => { 
        state.loading = false;
        state.apikey = action.payload.apikey;
      }
      ).addCase(deactivateApiKey.rejected, (state, action) => {
         state.loading = false;
         state.error = action.payload || 'Api key creation error';
      }
      ).addCase(deactivateApiKey.pending, (state) => {
        state.loading = true;
        state.error = null;
      }).addCase(activateApiKey.fulfilled, (state, action) => {
        state.loading = false;
        state.apikey = action.payload.apikey;
      }).addCase(activateApiKey.rejected, (state, action) => {
         state.loading = false;
         state.error = action.payload || 'Api key creation error';
      }).addCase(activateApiKey.pending, (state) => {
        state.loading = true;
        state.error = null;
      }
    )
    
  },
});

export const { logout } = piAuthSlice.actions;
export default piAuthSlice.reducer;
