import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';

export default function NotFound() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <section>
      <h2>404: Not Found</h2>

      {/* <button>Go Home</button> */}
      <p>
        The path <code>{pathname}</code> is invalid
      </p>
      <Link to="/">
        <button>Go Home</button>
      </Link>
      <button onClick={() => navigate(-1)}>Back</button>
    </section>
  );
}
