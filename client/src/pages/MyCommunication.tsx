import { Layout } from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { MessageSquare, ListTodo, CheckSquare } from 'lucide-react';

export function MyCommunication() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {t('myCommunication')}
            </h1>
            <p className="text-slate-600">
              {t('communicationSubtitle')}
            </p>
          </div>

          {/* Coming Soon Banner */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-emerald-200 p-12 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              {/* Icon */}
              <div className="flex justify-center gap-4 mb-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-emerald-600" />
                </div>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <ListTodo className="w-8 h-8 text-blue-600" />
                </div>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <CheckSquare className="w-8 h-8 text-purple-600" />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                {t('comingSoon')}
              </h2>

              {/* Description */}
              <div className="space-y-3 text-slate-600">
                <p className="text-lg">
                  {t('commsSystemTitle')}
                </p>
                <p className="text-sm max-w-xl mx-auto">
                  {t('commsSystemDescription')}
                </p>
              </div>

              {/* Features Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-900 mb-1">{t('messagingFeature')}</h3>
                  <p className="text-xs text-slate-600">{t('messagingFeatureDesc')}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <ListTodo className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-900 mb-1">{t('taskManagementFeature')}</h3>
                  <p className="text-xs text-slate-600">{t('taskManagementFeatureDesc')}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <CheckSquare className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-900 mb-1">{t('notificationsFeature')}</h3>
                  <p className="text-xs text-slate-600">{t('notificationsFeatureDesc')}</p>
                </div>
              </div>

              {/* Status */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500">
                  {t('currentlyInDevelopment')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
