/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';

// Support both standard Vite env and Node/Process env
const SUPABASE_URL = ((import.meta as any).env?.VITE_SUPABASE_URL || process.env?.SUPABASE_URL) ?? '';
const SUPABASE_ANON_KEY = ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY || process.env?.SUPABASE_ANON_KEY) ?? '';

export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

if (!hasSupabase) {
  console.warn(
    'Supabase URL or Anon Key is missing in environment variables. ' +
    'Codemanaic Studio will operate in Local Simulation Mode using local storage persistence. ' +
    'To connect to your live Supabase database, please define VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your secrets.'
  );
}

// Instantiate client if keys exist, otherwise export a dummy object (null-safe)
export const supabase = hasSupabase
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : (null as any);
