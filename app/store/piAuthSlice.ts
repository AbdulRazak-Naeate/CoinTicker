/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { APIKey, AuthResult } from '../types/piAuth';
import { axiosClient, axiosPiClient, config } from '../lib/axiosClient';
import { IUser } from '../models/User';
import { decrypt } from '@/lib/cryptoUtils';

interface PiAuthState {
  authResult: AuthResult | null;
  user: IUser | null;
  apikey: APIKey | null;
  loading: boolean;
  error: string | null;
}

// ...existing imports...

const getInitialState = (): PiAuthState => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('piAuth');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          loading: false,
          error: null,
        };
      } catch {
        // ignore parse errors
      }
    }
  }
  return {
    authResult: null,
    user: null,
    apikey: null,
    loading: false,
    error: null,
  };
};

const initialState: PiAuthState = getInitialState();

/* const initialState: PiAuthState = {
  authResult: null,
  user: null,
  apikey: null,
  loading: false,
  error: null,
}; */

// Helpers
const setPending = (state: PiAuthState) => {
  state.loading = true;
  state.error = null;
};

const setRejected = (state: PiAuthState, action: PayloadAction<string | undefined>) => {
  state.loading = false;
  state.error = action.payload || 'Something went wrong';
};

// Logout from server
export const logoutFromServer = createAsyncThunk<void, void, { rejectValue: string }>(
  'piAuth/logoutFromServer',
  async (_, { rejectWithValue }) => {
    try {
      await axiosClient.get('/api/v1/auth/signout');
      if (typeof window !== 'undefined') localStorage.removeItem('piAuth');
    } catch (error: any) {
      return rejectWithValue(error.message || 'Logout failed');
    }
  }
);

// Create API key
export const createApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },
  string,
  { rejectValue: string }
>(
  'piAuth/apiKey/create',
  async (userId, { rejectWithValue }) => {
    try {
      console.log("Creating API key for userId:", userId);
      const response = await axiosClient.post('/api/v1/auth/keys', { userId });
      // If the API returns the APIKey object directly, use it as is
      // If you need to decrypt, ensure the result matches the APIKey type
      const apiKey: APIKey = response.data.apiKey;
      console.log("API key creation response:", apiKey);
      // Return the full APIKey object, but replace the key with the decrypted value
      return {
        apikey: { ...apiKey, key: decrypt(apiKey.key).toString() },
        userId: apiKey.userId,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key creation failed');
    }
  }
);

// Regenerate API key
interface RegenerateApiKeyArgs {
  userId: string;
  oldkeyId: string;
}

export const regenerateApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },
  RegenerateApiKeyArgs,
  { rejectValue: string }
>(
  'piAuth/apiKey/regenerate',
  async ({ userId, oldkeyId }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.put('/api/v1/auth/keys', { userId, oldkeyId });
      console.log(response);
      return {
        apikey: { ...response.data.apiKey, key: decrypt(response.data.apiKey.key).toString() },
        userId: response.data.apiKey.userId,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key regeneration failed');
    }
  }
);

// Deactivate and Activate API key
interface DeactivateApiKeyArgs {
  userId: string;
  key: string;
}

export const deactivateApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },
  DeactivateApiKeyArgs,
  { rejectValue: string }
>(
  'piAuth/apiKey/deactivate',
  async ({ userId, key }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.patch('/api/v1/auth/keys', { userId, key });
      return {
        apikey:  { ...response.data.apiKey, key: decrypt(response.data.apiKey.key).toString() },
        userId: response.data.apiKey.userId,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key deactivation failed');
    }
  }
);

export const activateApiKey = createAsyncThunk<
  { apikey: APIKey; userId: string },
  DeactivateApiKeyArgs,
  { rejectValue: string }
>(
  'piAuth/apiKey/activate',
  async ({ userId, key }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.patch('/api/v1/auth/keys/activate', { userId, key });
      return {
        apikey: { ...response.data.apiKey, key: decrypt(response.data.apiKey.key).toString() },
        userId: response.data.apiKey.userId,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'API key activation failed');
    }
  }
);

interface UpdateUserData {
  userId: string;
  [key: string]: any;
}

export const updateUser = createAsyncThunk<
  { user: IUser },
  { data: UpdateUserData },
  { rejectValue: string }
>(
  'piAuth/user/update',
  async ({ data }, { rejectWithValue }) => {
    try {
      console.log("data", data);
      const response = await axiosClient.put(`/api/v1/user`, data);
      return { user: response.data };
    } catch (error: any) {
      return rejectWithValue(error.message || 'User update failed');
    }
  }
);

// ...existing code...

export const authenticateWithPi = createAsyncThunk<
  { authResult: AuthResult; user: IUser; apikey: APIKey | null },
  void,
  { rejectValue: string }
>('piAuth/authenticate', async (_, { rejectWithValue }) => {
 
  try {
    if (typeof window === 'undefined') {
      return rejectWithValue('Window is undefined, cannot access Pi SDK');
    }
      
    console.log("window.Pi: ", window.Pi);
    if (!window.Pi) {
      throw new Error('Pi Network SDK not loaded');
    }

    const onIncompletePaymentFound = async (payment: any) => {
      try {
        console.log('onIncompletePaymentFound', payment);
        const response = await axiosPiClient.post('/api/v1/pi/incomplete', { payment }, config);
        if (response.status === 200) {
          console.log('Completed order:', response.data.completedorder);
        }
      } catch (err) {
        console.error('Incomplete payment handler error', err);
      }
    };

    const authResult = await window.Pi.authenticate(
      ['payments', 'username', 'wallet_address'],
      onIncompletePaymentFound
    ) as AuthResult;
          console.log("Auth Result: ", authResult);
    // Register or login the user
    const response = await axiosClient.post('/api/v1/auth/register', { authResult });
    console.log("Register response:", response.data);
    // Handle backend errors
    if (response.data?.error) {
      throw new Error(response.data.error);
    }

    // Normalize user object
    const user: IUser = {
      ...response.data,
      userId: response.data.userId || response.data._id || response.data.uid,
      uid: response.data.uid || response.data.userId || response.data._id,
      username: response.data.username,
      email: response.data.email,
      scopes: response.data.scopes,
      subscriptionPlan: response.data.subscriptionPlan,
    };

    if (!user || !user.userId) {
      throw new Error('User registration failed: missing userId');
    }

    // Fetch API key if userId is present and valid
    let apikey: APIKey | null = null;
    if (user.userId) {
      try {
        const keyRes = await axiosClient.get(`/api/v1/auth/keys/byuserId/${user.userId}`);
        apikey = keyRes.data?.apiKey || null;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err: any) {
        // Optionally log or handle API key fetch error, but don't block login
        apikey = null;
      }
    }

    const result = { authResult, user, apikey: apikey ? { ...apikey, key: decrypt(apikey.key).toString() } : null };

    if (typeof window !== 'undefined') {
      localStorage.setItem('piAuth', JSON.stringify(result));
    }

    return result;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Authentication failed');
  }
});


const piAuthSlice = createSlice({
  name: 'piAuth',
  initialState,
  reducers: {
    logout: (state) => {
      state.authResult = null;
      state.user = null;
      state.apikey = null;
      state.loading = false;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('piAuth');
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(authenticateWithPi.pending, setPending)
      .addCase(authenticateWithPi.fulfilled, (state, action) => {
        state.loading = false;
        state.authResult = action.payload.authResult;
        state.user = action.payload.user;
        state.apikey = action.payload.apikey;
      }).addCase(authenticateWithPi.rejected, setRejected)
      .addCase(updateUser.pending, setPending)
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      }).addCase(updateUser.rejected, setRejected)
      .addCase(logoutFromServer.fulfilled, (state) => {
        state.authResult = null;
        state.user = null;
        state.apikey = null;
        state.loading = false;
        state.error = null;
        if (typeof window !== 'undefined') localStorage.removeItem('piAuth');

        state.error = null;
      }).addCase(createApiKey.pending, setPending)
      .addCase(createApiKey.fulfilled, (state, action) => {
        state.loading = false;
        state.apikey = action.payload.apikey;
      })
      .addCase(createApiKey.rejected, setRejected)

      .addCase(regenerateApiKey.pending, setPending)
      .addCase(regenerateApiKey.fulfilled, (state, action) => {
        state.loading = false;
        state.apikey = action.payload.apikey;
      })
      .addCase(regenerateApiKey.rejected, setRejected)

      .addCase(deactivateApiKey.pending, setPending)
      .addCase(deactivateApiKey.fulfilled, (state, action) => {
        state.loading = false;
        state.apikey = action.payload.apikey;
      })
      .addCase(deactivateApiKey.rejected, setRejected)

      .addCase(activateApiKey.pending, setPending)
      .addCase(activateApiKey.fulfilled, (state, action) => {
        state.loading = false;
        state.apikey = action.payload.apikey;
      })
      .addCase(activateApiKey.rejected, setRejected);
  },
});

export const { logout } = piAuthSlice.actions;
export default piAuthSlice.reducer;
