import { supabase } from '../lib/supabase';

export interface StudentProfile {
  id: string;
  user_email: string;
  completed_courses: string[];
  courses_in_progress: string[];
  course_progress: Record<string, number>;
  completed_lectures: Record<string, (string | number)[]>;
  learning_streak: number;
  lectures_completed: number;
  last_active: string;
}

export const profileService = {
  async getProfile() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('student_profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error && error.code === 'PGRST116') {
      // Profile doesn't exist, create it
      return this.createProfile(user.id, user.email || '');
    }

    return data as StudentProfile;
  },

  async createProfile(id: string, email: string) {
    const { data, error } = await supabase
      .from('student_profiles')
      .insert([
        { id, user_email: email }
      ])
      .select()
      .single();

    if (error) throw error;
    return data as StudentProfile;
  },

  async updateCourseProgress(courseTitle: string, progress: number, completedLectureId?: string | number) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const profile = await this.getProfile();
    if (!profile) return;

    const updatedProgress = { 
      ...(profile.course_progress || {}), 
      [courseTitle]: progress 
    };

    const updatedCompletedLectures = {
      ...(profile.completed_lectures || {})
    };

    let lecturesCompletedIncrement = 0;
    if (completedLectureId !== undefined) {
      const currentLectures = updatedCompletedLectures[courseTitle] || [];
      const lectureIdStr = String(completedLectureId);
      const currentLecturesStr = currentLectures.map(String);
      
      if (!currentLecturesStr.includes(lectureIdStr)) {
        updatedCompletedLectures[courseTitle] = [...currentLectures, completedLectureId];
        lecturesCompletedIncrement = 1;
      }
    }

    const updateData: any = {
      course_progress: updatedProgress,
      completed_lectures: updatedCompletedLectures,
      last_active: new Date().toISOString()
    };

    if (lecturesCompletedIncrement > 0) {
      updateData.lectures_completed = (profile.lectures_completed || 0) + lecturesCompletedIncrement;
    }

    // If progress is 100, add to completed_courses if not already there
    if (progress === 100) {
      const completedCourses = profile.completed_courses || [];
      if (!completedCourses.includes(courseTitle)) {
        updateData.completed_courses = [...completedCourses, courseTitle];
      }
    } else if (progress > 0) {
      // If progress > 0 and not 100, add to courses_in_progress if not already there
      const inProgress = profile.courses_in_progress || [];
      if (!inProgress.includes(courseTitle)) {
        updateData.courses_in_progress = [...inProgress, courseTitle];
      }
    }

    const { error } = await supabase
      .from('student_profiles')
      .update(updateData)
      .eq('id', user.id);

    if (error) throw error;
  },

  async updateProgress(lecturesCompleted: number) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase
      .from('student_profiles')
      .update({ 
        lectures_completed: lecturesCompleted,
        last_active: new Date().toISOString()
      })
      .eq('id', user.id);
  }
};
