import type { DateField } from 'payload'

export const publishedAtField: DateField = {
  name: 'publishedAt',
  type: 'date',
  label: 'Schedule Publish',
  timezone: {
    defaultTimezone: 'Asia/Kathmandu',
    supportedTimezones: [
      { label: 'Nepal (NPT +5:45)', value: 'Asia/Kathmandu' },
      { label: 'Dubai (GST +4:00)', value: 'Asia/Dubai' },
    ],
  },
  defaultValue: () => new Date().toISOString(),
  admin: {
    description: 'Leave as-is to publish immediately, or set a future date to schedule.',
    date: { pickerAppearance: 'dayAndTime' },
    position: 'sidebar',
  },
}
