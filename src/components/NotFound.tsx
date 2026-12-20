import { Link } from 'react-router';

export default function NotFound() {
  return (
    <>
      404 not found <Link to={'/'}>Home</Link>{' '}
    </>
  );
}
