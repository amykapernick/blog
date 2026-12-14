// Feed readers show posts away from the site, so relative URLs need to be absolute and scripts won't run
const feedContent = ({ html, video, site }) => {
	const content = html
		.replace(/<script\b[\s\S]*?<\/script>/gi, '')
		.replace(/(\s(?:src|href|poster)=["'])(\/(?!\/)[^"']*)/gi, (_, attr, path) => `${attr}${new URL(path, site)}`);

	if (!video) {
		return content;
	}

	const videoUrl = /^https?:\/\//.test(video) ? video : `https://${video}`;

	return `${content}<p><a href="${videoUrl}">Watch the video</a></p>`;
};

export default feedContent;
