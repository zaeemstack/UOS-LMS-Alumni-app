import { Alert, Linking } from 'react-native';

const TITLES = new Set(['dr', 'dr.', 'prof', 'prof.', 'mr', 'mr.', 'ms', 'ms.', 'mrs', 'mrs.']);

export function getInitials(fullName: string): string {
  const cleaned = fullName
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0 && !TITLES.has(part.toLowerCase()));

  if (cleaned.length === 0) return 'AB';
  if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
  return `${cleaned[0][0]}${cleaned[cleaned.length - 1][0]}`.toUpperCase();
}

export function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export async function openExternalUrl(rawUrl?: string, label = 'link'): Promise<void> {
  if (!rawUrl || !rawUrl.trim()) {
    Alert.alert('Not provided', `No ${label} URL has been added for this alumnus yet.`);
    return;
  }
  const url = normalizeUrl(rawUrl);
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Cannot open link', `Unable to open ${url}`);
    }
  } catch {
    Alert.alert('Cannot open link', `Unable to open ${url}`);
  }
}

export async function openEmailCompose(
  email?: string,
  subject = 'Connecting via Physics Alumni Network',
  body = ''
): Promise<void> {
  if (!email || !email.trim()) {
    Alert.alert('Not provided', 'No email address has been added yet.');
    return;
  }
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  const mailto = `mailto:${email.trim()}?subject=${encodedSubject}&body=${encodedBody}`;
  try {
    await Linking.openURL(mailto);
  } catch {
    Alert.alert('Email', `You can reach them at:\n${email.trim()}`);
  }
}

export async function openPhoneDial(phone?: string): Promise<void> {
  if (!phone || !phone.trim()) {
    Alert.alert('Not provided', 'No phone number has been added yet.');
    return;
  }
  const telUrl = `tel:${phone.trim().replace(/\s+/g, '')}`;
  try {
    await Linking.openURL(telUrl);
  } catch {
    Alert.alert('Phone', `Phone number:\n${phone.trim()}`);
  }
}
