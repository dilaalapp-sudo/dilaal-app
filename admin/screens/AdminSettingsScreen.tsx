import React, { useEffect, useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { adminJson } from '../lib/adminApi';
import { useToast } from '../context/ToastContext';

interface SystemSettings {
  marketplaceName: string;
  escrowMode: string;
  registrationEnabled: boolean;
  emailConfirmationRequired: boolean;
  defaultCurrency: string;
  supportedPaymentMethods: string[];
  note?: string;
}

export const AdminSettingsScreen: React.FC = () => {
  const { admin } = useAdminAuth();
  const { toast } = useToast();
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const data = await adminJson<SystemSettings>('/api/admin/settings');
        if (!cancelled) setSettings(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load settings.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const save = async () => {
    if (!settings) return;
    try {
      setSaving(true);
      setError(null);
      const updated = await adminJson<SystemSettings>('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      setSettings(updated);
      toast('Settings updated for this server session.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save settings.';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="bg-surface-container rounded-2xl border border-outline-variant/25 p-5">
        <h3 className="text-sm font-bold text-on-surface mb-4">Your Admin Profile</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-outline">Name</span><span className="text-on-surface font-medium">{admin?.name ?? '—'}</span></div>
          <div className="flex justify-between"><span className="text-outline">Email</span><span className="text-on-surface font-medium">{admin?.email}</span></div>
          <div className="flex justify-between"><span className="text-outline">Role</span><span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-primary-container text-on-primary">{admin?.role}</span></div>
          <div className="flex justify-between"><span className="text-outline">Account ID</span><span className="text-on-surface-variant font-mono text-xs truncate max-w-[240px]">{admin?.id}</span></div>
        </div>
      </div>

      <div className="bg-surface-container rounded-2xl border border-outline-variant/25 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-on-surface">System Configuration</h3>
          <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-primary-container/20 text-primary">Session-editable</span>
        </div>

        {loading ? (
          <LoadingSkeleton height="260" />
        ) : error && !settings ? (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-error-container/20 border border-error/30 text-sm text-error">
            <span className="material-symbols-outlined text-lg">error</span>{error}
          </div>
        ) : settings ? (
          <div className="space-y-4 text-sm">
            <label className="block">
              <span className="text-outline">Marketplace name</span>
              <input className="mt-1 w-full px-3 py-2 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={settings.marketplaceName} onChange={(e) => setSettings({ ...settings, marketplaceName: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-outline">Escrow mode</span>
              <input className="mt-1 w-full px-3 py-2 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={settings.escrowMode} onChange={(e) => setSettings({ ...settings, escrowMode: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-outline">Default currency</span>
              <input className="mt-1 w-full px-3 py-2 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={settings.defaultCurrency} onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value.toUpperCase() })} />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-outline">Registration enabled</span>
              <input type="checkbox" checked={settings.registrationEnabled} onChange={(e) => setSettings({ ...settings, registrationEnabled: e.target.checked })} />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-outline">Email confirmation required</span>
              <input type="checkbox" checked={settings.emailConfirmationRequired} onChange={(e) => setSettings({ ...settings, emailConfirmationRequired: e.target.checked })} />
            </label>
            <label className="block">
              <span className="text-outline">Payment methods (comma-separated)</span>
              <input className="mt-1 w-full px-3 py-2 rounded-xl border border-outline-variant/30 bg-surface-container-lowest" value={settings.supportedPaymentMethods.join(', ')} onChange={(e) => setSettings({ ...settings, supportedPaymentMethods: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
            </label>
            {settings.note && <p className="text-[11px] text-outline">{settings.note}</p>}
            {error && <p className="text-[11px] text-error">{error}</p>}
            <div className="flex justify-end">
              <button type="button" onClick={save} disabled={saving} className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-primary text-on-primary hover:bg-primary/90 disabled:opacity-60">
                {saving ? 'Saving…' : 'Save settings'}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};