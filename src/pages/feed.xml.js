import rss from '@astrojs/rss';
import getAllPosts from '../utils/getAllPosts';
import feedContent from '../utils/feedContent';

export const GET = async ({ site }) => {
	const { allPosts } = await getAllPosts({
		files: {
			post: Object.values(import.meta.glob('../../posts/**/*.md', { eager: true })),
			video: Object.values(import.meta.glob('../../videos/**/*.md', { eager: true })),
		},
	});

	const items = await Promise.all(
		allPosts.map(async ({ post }) => {
			const { title, description, date, categories, external, video } = post.frontmatter;

			return {
				title,
				description,
				link: external ?? `/${post.slug}`,
				pubDate: new Date(date),
				categories,
				content: feedContent({ html: await post.compiledContent(), video, site }),
			};
		})
	);

	return rss({
		title: `Amy's Blog`,
		description: `Amy's blog about tech, the web and life`,
		site,
		items,
		trailingSlash: false,
		xmlns: { atom: 'http://www.w3.org/2005/Atom' },
		customData: `<language>en-au</language><atom:link href="${new URL('feed.xml', site)}" rel="self" type="application/rss+xml"/>`,
	});
};
