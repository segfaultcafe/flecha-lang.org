import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const policy = JSON.parse(readFileSync(join(root, 'src/data/documentation-versions.json'), 'utf8'));
const failures = [];
const current = policy.current;
const currentSeries = current.split('.').slice(0, 2).join('.');

if (!/^0\.\d+\.\d+$/.test(current)) {
	failures.push(`pre-1.0 curriculum policy requires a current 0.x.y version, received ${current}`);
}
if (!Array.isArray(policy.archivedSeries) || !policy.archivedSeries.includes('0.3')) {
	failures.push('documentation archive must begin with the Flecha 0.3 series');
}

const activeRoots = [
	'.github/workflows/site-checks.yml',
	'curriculum/arrowfall',
	'curriculum/fixtures',
	'curriculum/main-evidence',
	'scripts/check-arrowfall.mjs',
	'scripts/check-curriculum.mjs',
	'scripts/check-main-practice.mjs',
	'src/components/ArrowfallCourseCard.astro',
	'src/data/arrowfall.mjs',
	'src/data/curriculum.mjs',
	'src/content/docs/learn.mdx',
	'src/content/docs/pt-br/learn.mdx',
	'src/content/docs/examples',
	'src/content/docs/docs/reference/library_api_style.md',
	'src/content/docs/docs/reference/longbow.md',
	'src/content/docs/docs/reference/network.md',
	'src/content/docs/docs/reference/package_ecosystem.md',
	'src/content/docs/tutorials',
	'src/content/docs/pt-br/tutorials',
];

const files = [];
const collect = (relative) => {
	const absolute = join(root, relative);
	if (!existsSync(absolute)) {
		failures.push(`missing version-policy input: ${relative}`);
		return;
	}
	const entries = readdirSync(absolute, { withFileTypes: true });
	for (const entry of entries) {
		const nested = join(relative, entry.name);
		if (entry.isDirectory()) collect(nested);
		else if (!nested.includes('/target/')) files.push(nested);
	}
};

for (const relative of activeRoots) {
	const absolute = join(root, relative);
	if (!existsSync(absolute)) {
		failures.push(`missing version-policy input: ${relative}`);
		continue;
	}
	try {
		const entries = readdirSync(absolute, { withFileTypes: true });
		for (const entry of entries) {
			const nested = join(relative, entry.name);
			if (entry.isDirectory()) collect(nested);
			else files.push(nested);
		}
	} catch {
		files.push(relative);
	}
}

const versionPatterns = [
	/\bv(0\.\d+\.\d+)\b/g,
	/\b(?:Flecha|Longbow|toolchain)\s+(?:v)?(0\.\d+\.\d+)\b/gi,
	/\bflecha-(0\.\d+\.\d+)\b/g,
	/"(?:flecha|toolchain|release)"\s*:\s*"(0\.\d+\.\d+)"/g,
];
const seriesPatterns = [/\bFlecha\s+(?:v)?(0\.\d+)(?!\.\d)\b/gi];
for (const relative of files) {
	const body = readFileSync(join(root, relative), 'utf8');
	for (const versionPattern of versionPatterns) {
		for (const match of body.matchAll(versionPattern)) {
			if (match[1] !== current) failures.push(`${relative}: active curriculum references ${match[0]} instead of v${current}`);
		}
	}
	for (const seriesPattern of seriesPatterns) {
		for (const match of body.matchAll(seriesPattern)) {
			if (match[1] !== currentSeries) failures.push(`${relative}: active curriculum references ${match[0]} instead of Flecha ${currentSeries}`);
		}
	}
}

for (const relative of [
	'src/content/docs/docs/versions.md',
	'src/content/docs/docs/versions/v0-3.md',
	'src/content/docs/pt-br/docs/versions.md',
	'src/content/docs/pt-br/docs/versions/v0-3.md',
]) {
	if (!existsSync(join(root, relative))) failures.push(`missing bilingual version archive page: ${relative}`);
}

if (failures.length) {
	console.error(`Documentation version policy failed (${failures.length}):`);
	for (const failure of failures) console.error(`- ${failure}`);
	process.exit(1);
}

console.log(`Validated latest-only pre-1.0 curriculum policy at Flecha v${current} and the bilingual archive beginning with v${policy.archiveStart}.`);
