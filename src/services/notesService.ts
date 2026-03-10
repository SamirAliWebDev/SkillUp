import { supabase } from '../lib/supabase';

export interface LectureNote {
  id?: string;
  user_id?: string;
  lecture_id: string;
  course_title: string;
  content: string;
  created_at?: string;
  updated_at?: string;
}

export const notesService = {
  async getNote(courseTitle: string, lectureId: string): Promise<LectureNote | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('lecture_notes')
      .select('*')
      .eq('user_id', user.id)
      .eq('course_title', courseTitle)
      .eq('lecture_id', lectureId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching note:', error);
      return null;
    }

    return data;
  },

  async saveNote(courseTitle: string, lectureId: string, content: string): Promise<LectureNote | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const existingNote = await this.getNote(courseTitle, lectureId);

    if (existingNote) {
      const { data, error } = await supabase
        .from('lecture_notes')
        .update({ 
          content, 
          updated_at: new Date().toISOString() 
        })
        .eq('id', existingNote.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      const { data, error } = await supabase
        .from('lecture_notes')
        .insert({
          user_id: user.id,
          lecture_id: lectureId,
          course_title: courseTitle,
          content
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }
  },

  async getAllNotes(): Promise<LectureNote[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('lecture_notes')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching all notes:', error);
      return [];
    }

    return data || [];
  }
};
