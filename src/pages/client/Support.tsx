import { useEffect, useState } from 'react';
import { Plus, MessageSquare } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function Support() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTickets();
  }, [user]);

  const loadTickets = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('support_tickets')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    setTickets(data || []);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-600';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-600';
      case 'waiting':
        return 'bg-purple-100 text-purple-600';
      case 'closed':
        return 'bg-slate-100 text-slate-600';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  const getStatusText = (status: string) => {
    const texts = {
      open: language === 'he' ? 'פתוח' : 'Open',
      in_progress: language === 'he' ? 'בטיפול' : 'In Progress',
      waiting: language === 'he' ? 'ממתין' : 'Waiting',
      closed: language === 'he' ? 'סגור' : 'Closed',
    };
    return texts[status as keyof typeof texts] || status;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600';
      case 'high':
        return 'text-orange-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">
          {language === 'he' ? 'תמיכה' : 'Support'}
        </h1>
        <Button variant="primary">
          <Plus className="w-4 h-4 me-2" />
          {language === 'he' ? 'פתח כרטיס חדש' : 'New Ticket'}
        </Button>
      </div>

      {tickets.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              {language === 'he' ? 'אין כרטיסי תמיכה' : 'No Support Tickets'}
            </h3>
            <p className="text-slate-600 mb-6">
              {language === 'he'
                ? 'עדיין לא פתחת כרטיסי תמיכה. נשמח לעזור לך בכל שאלה.'
                : "You haven't opened any support tickets yet. We're happy to help with any question."}
            </p>
            <Button variant="primary">
              <Plus className="w-4 h-4 me-2" />
              {language === 'he' ? 'פתח כרטיס תמיכה' : 'Open Support Ticket'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} hover className="cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {ticket.subject}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                        {getStatusText(ticket.status)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span>
                        {language === 'he' ? 'קטגוריה: ' : 'Category: '}
                        {ticket.category}
                      </span>
                      <span className={getPriorityColor(ticket.priority)}>
                        {language === 'he' ? 'עדיפות: ' : 'Priority: '}
                        {ticket.priority}
                      </span>
                      <span>
                        {new Date(ticket.created_at).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
