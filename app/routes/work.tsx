import { redirect } from 'react-router';

/** The gallery lives on the home page now; `/work` only exists as the parent of each piece's URL. */
export function clientLoader() {
	return redirect('/#work');
}

export default function Work() {
	return null;
}
