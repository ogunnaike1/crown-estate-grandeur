import { Button } from "@/components/ui";
export default function NotFound() {
  return <div className="page page--dark lost"><h1>This plot is empty</h1><p>The page you asked for is not here. It may have been sold or moved.</p><div className="row row--mid"><Button href="/properties">See every property</Button><Button href="/" kind="glass">Go home</Button></div></div>;
}
