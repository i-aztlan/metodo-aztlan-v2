export const isLikelyArgentina = async () => {
	try {
		const response = await fetch('https://ipinfo.io/json');
		if (!response.ok) throw new Error('Network response was not ok.');

		const data = await response.json();

		return data.country === 'AR';
	} catch (error) {
		console.error('Failed to fetch country, defaulting to international:', error);
	}

	return false;
};
