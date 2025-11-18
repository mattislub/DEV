import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Diamond, Code2, Calendar, BookOpen, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Project {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  category: string;
  technologies: string[];
  image_url?: string;
  project_url?: string;
  featured: boolean;
}

export function Portfolio() {
  const { language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.error('Supabase configuration missing. Please check your .env file.');
        setProjects([]);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .eq('published', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
      // Set empty array on error to prevent UI issues
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web':
        return Code2;
      case 'mobile':
        return Calendar;
      case 'ecommerce':
        return BookOpen;
      case 'jewelry':
        return Diamond;
      default:
        return Code2;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">
            {language === 'he' ? 'טוען פרויקטים...' : 'Loading projects...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {language === 'he' ? 'תיק עבודות' : 'Portfolio'}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {language === 'he'
              ? 'הצצה לחלק מהפרויקטים שיצרנו עבור לקוחותינו'
              : 'A glimpse at some of the projects we created for our clients'}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600">
              {language === 'he' ? 'אין פרויקטים להצגה כרגע' : 'No projects to display'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => {
              const Icon = getCategoryIcon(project.category);
              const title = language === 'he' ? project.title : project.title_en;
              const description = language === 'he' ? project.description : project.description_en;

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group hover:scale-105"
                >
                  {project.image_url ? (
                    <div
                      className="h-48 bg-cover bg-center relative overflow-hidden"
                      style={{ backgroundImage: `url(${project.image_url})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/80 to-slate-700/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Icon className="w-16 h-16 text-white" />
                      </div>
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-cyan-500 to-slate-700 flex items-center justify-center">
                      <Icon className="w-24 h-24 text-white opacity-80" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-slate-900 flex-1">
                        {title}
                      </h3>
                      {project.project_url && (
                        <a
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-2 p-2 text-cyan-600 hover:text-cyan-700 hover:bg-cyan-50 rounded-2xl transition-all duration-200 hover:scale-110"
                          title={language === 'he' ? 'צפה באתר' : 'View site'}
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-100 to-cyan-200 text-cyan-700 text-sm font-medium rounded-full shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
