
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

// Save a player comparison

export async function saveComparison(player1, player2) {
  if (!player1 || !player2) {
    throw new Error('Both players must be selected.');
  }

  const { data, error } = await supabase
    .from('comparisons')
    .insert({
      player1_id: String(player1.id),
      player1_name: player1.name,
      player1_team: player1.team,
      player1_stats: player1.stats,

      player2_id: String(player2.id),
      player2_name: player2.name,
      player2_team: player2.team,
      player2_stats: player2.stats
    });

  if (error) {
    console.error('Supabase saveComparison error:', error);
    throw error;
  }

  return data;
}


// Get saved comparisons
export async function getComparisons() {
  const { data, error } = await supabase
    .from('comparisons')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

// Delete a comparison
export async function deleteComparison(id) {
  const { error } = await supabase
    .from('comparisons')
    .delete()
    .eq('id', id);

  if (error) {
    throw error;
  }
}
