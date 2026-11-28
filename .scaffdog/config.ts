import type { Config } from 'scaffdog';
import { Temporal } from 'temporal-polyfill-lite';
import { ulid } from 'ulid';

const TIME_ZONE = 'Asia/Tokyo';

const toString = (value: unknown): string => (typeof value === 'string' ? value : '');

const quote = (value: string): string => `'${value.replaceAll("'", "''")}'`;

export default {
	files: ['*'],
	helpers: [
		{
			ulid: (): string => ulid(),
			now: (): string => Temporal.Now.zonedDateTimeISO(TIME_ZONE).toString({ smallestUnit: 'millisecond' }),
			quote: (_, value: unknown): string => quote(toString(value)),
			tags: (_, value: unknown): string => {
				const tags = toString(value)
					.split(',')
					.map((tag) => tag.trim())
					.filter((tag) => tag !== '');

				return `[${tags.map((tag) => quote(tag)).join(', ')}]`;
			},
		},
	],
} satisfies Config;
