export default {
	sortOrder: "desc",

	getSortedData: () => {
		const data = getHintQuery.data || [];

		return data.sort((a, b) => {
			const t1 = new Date(a.created_at);
			const t2 = new Date(b.created_at);

			return CategoryMapJS.sortOrder === "desc"
				? t2 - t1        // DESC
			: t1 - t2;       // ASC
		});
	},

	setSort: (column, order) => {
		// Appsmith onSort는 columnName, order(asc/desc)를 자동 제공
		CategoryMapJS.sortOrder = order;
	}
}
