import { useEffect, useState, type FormEvent } from 'react';
import { buttonClass } from '../lib/button';
import { mockSafetyReview } from '../lib/mockSafetyReview';

type Platform = 'X' | 'Instagram' | 'TikTok';
type ReviewStatus = 'New' | 'Reviewed' | 'Follow-up needed' | 'Not a case';

interface Comment {
  id: string;
  text: string;
  status: ReviewStatus;
  author: string;
  posted: string;
  rationale: string;
  potential: boolean;
}

interface Post {
  id: string;
  platform: Platform;
  company: string;
  product: string;
  spokesperson: string;
  url: string;
  content: string;
  published: string;
  views: number | null;
  likes: number | null;
  commentCount: number | null;
  comments: Comment[];
  simulatedChecks: number;
}

const platforms: Platform[] = ['X', 'Instagram', 'TikTok'];
const statuses: ReviewStatus[] = ['New', 'Reviewed', 'Follow-up needed', 'Not a case'];
const budget = 20;
const simulatedSpend: Record<Platform, number> = { X: 6.2, Instagram: 4.75, TikTok: 2.1 };
const initialPosts: Post[] = [
  {
    id: 'x-example', platform: 'X', company: 'Example Pharma', product: 'Example Product A',
    spokesperson: 'Example Creator', url: 'https://x.com/example/status/100',
    content: 'Fictional sponsored product announcement.', published: 'Example date: 12 Dec',
    views: 12300, likes: 420, commentCount: 48, simulatedChecks: 0,
    comments: [
      { id: 'x-1', author: 'Example user 1', posted: 'Example date: 12 Dec', text: 'Fictional comment: I felt tired after using the example product.', status: 'New', potential: true, rationale: 'Mentions tiredness after use of the example product; a reviewer should assess the context.' },
      { id: 'x-2', author: 'Example user 2', posted: 'Example date: 12 Dec', text: 'Fictional comment: Where can I find more information?', status: 'Reviewed', potential: false, rationale: 'Asks for information without mentioning an adverse experience.' },
    ],
  },
  {
    id: 'instagram-example', platform: 'Instagram', company: 'Example Pharma', product: 'Example Product A',
    spokesperson: 'Example Creator', url: 'https://www.instagram.com/p/example/',
    content: 'Fictional sponsored image post.', published: 'Example date: 14 Dec',
    views: 28600, likes: 1400, commentCount: 102, simulatedChecks: 0,
    comments: [
      { id: 'ig-1', author: 'Example user 3', posted: 'Example date: 14 Dec', text: 'Fictional comment: I experienced a headache after the example product.', status: 'New', potential: true, rationale: 'Mentions a headache after use of the example product; a reviewer should assess the context.' },
      { id: 'ig-2', author: 'Example user 4', posted: 'Example date: 14 Dec', text: 'Fictional comment: Thank you for sharing.', status: 'Reviewed', potential: false, rationale: 'Expresses thanks without mentioning an adverse experience.' },
    ],
  },
  {
    id: 'tiktok-example', platform: 'TikTok', company: 'Example Pharma', product: 'Example Product B',
    spokesperson: 'Example Creator', url: 'https://www.tiktok.com/@example/video/100',
    content: 'Fictional sponsored video post.', published: 'Example date: 16 Dec',
    views: 54700, likes: 2300, commentCount: 190, simulatedChecks: 0,
    comments: [
      { id: 'tt-1', author: 'Example user 5', posted: 'Example date: 16 Dec', text: 'Fictional comment: I felt dizzy after using the example product.', status: 'New', potential: true, rationale: 'Mentions dizziness after use of the example product; a reviewer should assess the context.' },
      { id: 'tt-2', author: 'Example user 6', posted: 'Example date: 16 Dec', text: 'Fictional comment: I saw this video yesterday.', status: 'Reviewed', potential: false, rationale: 'Refers to the video without mentioning an adverse experience.' },
    ],
  },
];
const simulatedMentions = [
  { text: 'Fictional comment: I noticed nausea after taking the example product.', rationale: 'Mentions nausea after use of the example product; a reviewer should assess the context.' },
  { text: 'Fictional comment: I had a rash after using the example product.', rationale: 'Mentions a rash after use of the example product; a reviewer should assess the context.' },
];

const inputClass = 'mt-2 w-full rounded border border-rule bg-paper px-3 py-2 text-sm text-ink';
const fieldClass = 'block text-sm font-medium text-ink';
const money = (amount: number) => `$${amount.toFixed(2)}`;
const metric = (value: number | null) => value === null ? 'Not available' : value.toLocaleString('en-US');

function simulateCheck(post: Post): Post {
  const mention = simulatedMentions[post.simulatedChecks];
  return {
    ...post,
    simulatedChecks: post.simulatedChecks + 1,
    comments: mention
      ? [...post.comments, {
        id: `simulated-${post.simulatedChecks}`, ...mention, status: 'New',
        author: `Example user ${post.simulatedChecks + 7}`, posted: 'Simulated check', potential: true,
      }]
      : post.comments,
  };
}

function isPlatformUrl(value: string, platform: Platform): boolean {
  try {
    const url = new URL(value);
    const domains: Record<Platform, string[]> = {
      X: ['x.com', 'twitter.com'], Instagram: ['instagram.com'], TikTok: ['tiktok.com'],
    };
    return url.protocol === 'https:' && domains[platform].some((domain) =>
      url.hostname === domain || url.hostname.endsWith(`.${domain}`),
    );
  } catch {
    return false;
  }
}

export default function SocialMonitorDemo() {
  const [posts, setPosts] = useState(initialPosts);
  const [platform, setPlatform] = useState<Platform>('X');
  const [selectedId, setSelectedId] = useState(initialPosts[0].id);
  const [company, setCompany] = useState('');
  const [product, setProduct] = useState('');
  const [spokesperson, setSpokesperson] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const selected = posts.find((post) => post.id === selectedId);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPosts((previous) => previous.map(simulateCheck));
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  function addPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!company.trim() || !product.trim() || !spokesperson.trim() || !isPlatformUrl(url.trim(), platform)) {
      setError('Enter all fields and an HTTPS post URL for the selected platform.');
      return;
    }
    const id = `added-${Date.now()}-${posts.length}`;
    setPosts((previous) => [...previous, {
      id, platform, company: company.trim(), product: product.trim(), spokesperson: spokesperson.trim(),
      url: url.trim(), content: 'Added to this mock session. No post data was retrieved.',
      published: 'Not available', views: null, likes: null, commentCount: null, comments: [], simulatedChecks: 0,
    }]);
    setSelectedId(id);
    setCompany('');
    setProduct('');
    setSpokesperson('');
    setUrl('');
    setError('');
  }

  function checkNow() {
    setPosts((previous) => previous.map((post) => post.id === selectedId ? simulateCheck(post) : post));
  }

  function updateStatus(commentId: string, status: ReviewStatus) {
    setPosts((previous) => previous.map((post) => post.id !== selectedId ? post : {
      ...post,
      comments: post.comments.map((comment) => comment.id === commentId ? { ...comment, status } : comment),
    }));
  }

  return (
    <div className="space-y-8">
      <div role="note" className="border border-accent bg-paper-2 p-5 text-sm">
        <strong>Mock data only.</strong> Names, profiles, images, posts, comments, rationales, metrics, and spending are fictional.
        No social accounts are connected, no data is fetched or saved, and these are not real budget controls.
        Simulated checks run every 15 seconds only while this page is open, with two sample mentions per post.
        Do not enter real patient, personal, or confidential information. Refreshing clears changes.
      </div>

      <div>
        <h3 className="text-xl font-semibold">Simulated platform budgets</h3>
        <p className="mt-1 text-sm text-ink-2">Example spending against a $20 budget for each platform; no charges are made.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {platforms.map((name) => (
            <div key={name} className="border border-rule bg-paper-2 p-5">
              <p className="font-semibold">{name}</p>
              <p className="mt-2 text-2xl">{money(simulatedSpend[name])} <span className="text-sm text-ink-2">/ {money(budget)}</span></p>
              <p className="mt-1 text-sm text-ink-2">{money(budget - simulatedSpend[name])} simulated remaining</p>
              <progress className="mt-3 w-full accent-accent" value={simulatedSpend[name]} max={budget} aria-label={`${name} simulated budget used`} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <h3 className="text-xl font-semibold">Example posts</h3>
          <div className="mt-4 space-y-2" aria-label="Example posts">
            {posts.map((post) => (
              <button
                type="button" key={post.id} onClick={() => setSelectedId(post.id)}
                aria-pressed={selectedId === post.id}
                className={`w-full border p-4 text-left ${selectedId === post.id ? 'border-accent bg-paper-2' : 'border-rule'}`}
              >
                <span className="block font-semibold">{post.platform} · {post.product}</span>
                <span className="mt-1 block text-sm text-ink-2">{post.company} · {post.spokesperson}</span>
                <span className="mt-1 block text-sm text-ink-2">
                  {post.comments.filter((comment) => comment.status === 'New').length} awaiting review
                </span>
              </button>
            ))}
          </div>
        </div>
        {selected && (
          <div className="border border-rule p-5 sm:p-6">
            <p className="label">{selected.platform} · simulated post</p>
            <h3 className="mt-3 text-xl font-semibold">{selected.content}</h3>
            <div className="mt-5 border border-rule bg-paper-2 p-4" aria-label="Fictional post preview">
              <p className="text-sm font-semibold">{selected.spokesperson} · {selected.platform}</p>
              <p className="mt-1 text-xs text-ink-2">{selected.published} · Fictional sponsored post</p>
              {selected.id.endsWith('-example') ? (
                <div className="mt-3 grid min-h-40 place-items-center bg-accent p-6 text-center text-accent-ink">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider">Illustrative image · not a real post</p>
                    <p className="display mt-2 text-3xl">{selected.product}</p>
                    <p className="mt-2 text-sm">Fictional campaign preview</p>
                  </div>
                </div>
              ) : (
                <p className="mt-3 border border-dashed border-rule p-5 text-sm text-ink-2">
                  No image available. The submitted URL is not fetched.
                </p>
              )}
            </div>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="text-ink-2">Company</dt><dd>{selected.company}</dd></div>
              <div><dt className="text-ink-2">Product</dt><dd>{selected.product}</dd></div>
              <div><dt className="text-ink-2">Spokesperson</dt><dd>{selected.spokesperson}</dd></div>
              <div><dt className="text-ink-2">Published</dt><dd>{selected.published}</dd></div>
              <div><dt className="text-ink-2">Views</dt><dd>{metric(selected.views)}</dd></div>
              <div><dt className="text-ink-2">Likes</dt><dd>{metric(selected.likes)}</dd></div>
              <div><dt className="text-ink-2">Total comments</dt><dd>{metric(selected.commentCount)}</dd></div>
              <div className="min-w-0 sm:col-span-2"><dt className="text-ink-2">Post URL (not fetched)</dt><dd className="break-all">{selected.url}</dd></div>
            </dl>
            <h4 className="mt-7 font-semibold">Sample comment review</h4>
            <p className="mt-1 text-sm text-ink-2">
              Simulated checks: {selected.simulatedChecks}. Potential safety mentions require human PV review;
              they are not confirmed adverse events or automatically reportable cases.
            </p>
            <button type="button" className={`${buttonClass('outline', 'sm')} mt-3`} onClick={checkNow}>
              Simulate a check now
            </button>
            {selected.comments.length === 0 ? (
              <p className="mt-4 text-sm text-ink-2">No sample mentions yet. Wait for a simulated check or run one now.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {selected.comments.map((comment) => (
                  <li key={comment.id} className="border border-rule bg-paper-2 p-4">
                    <p className="text-sm">{comment.text}</p>
                    <p className="mt-1 text-sm font-semibold">
                      {comment.potential ? 'Potential safety mention · human review required' : 'No safety mention in this example'}
                    </p>
                    <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                      <div><dt className="text-ink-2">Fictional user</dt><dd>{comment.author}</dd></div>
                      <div><dt className="text-ink-2">Example time</dt><dd>{comment.posted}</dd></div>
                      <div className="sm:col-span-2"><dt className="text-ink-2">Example rationale</dt><dd>{comment.rationale}</dd></div>
                    </dl>
                    <div className="mt-4 border-t border-rule pt-4">
                      <p className="text-sm font-semibold">Mock case-element review · human decision required</p>
                      <p className="mt-1 text-sm text-ink-2">
                        Fixed demonstration, not an AI assessment. Mentioning an element does not establish it.
                      </p>
                      <dl className="mt-3 space-y-3 text-sm">
                        {mockSafetyReview(comment.potential).map((item) => (
                          <div key={item.element}>
                            <dt className="font-semibold">{item.element}: {item.status}</dt>
                            <dd className="text-ink-2">{item.evidence}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-3 text-sm text-ink-2">
                        A qualified PV reviewer must assess case validity, seriousness, causality, reporting
                        requirements, and follow-up. This demo makes no reportability decision or submission.
                        See <a className="underline" href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/e2dr1-post-approval-safety-data-definitions-and-standards-management-and-reporting-individual-case" target="_blank" rel="noopener noreferrer">FDA’s ICH E2D(R1) guidance</a>.
                      </p>
                    </div>
                    <details className="group relative mt-3">
                      <summary className="cursor-pointer text-sm font-semibold text-accent">
                        Hover, focus or tap for example details
                      </summary>
                      <div className="absolute left-0 z-10 mt-1 hidden w-full max-w-sm border border-rule bg-paper p-4 text-sm shadow-lg group-open:block group-hover:block group-focus-within:block">
                        <p><strong>Fictional user:</strong> {comment.author}</p>
                        <p><strong>Example time:</strong> {comment.posted}</p>
                        <p className="mt-2"><strong>Example rationale:</strong> {comment.rationale}</p>
                        <p className="mt-2">This is not a determination of causality or reportability.</p>
                      </div>
                    </details>
                    <label className="mt-3 block text-sm">
                      Review status
                      <select
                        value={comment.status}
                        onChange={(event) => {
                          const status = statuses.find((value) => value === event.target.value);
                          if (status) updateStatus(comment.id, status);
                        }}
                        className={inputClass}
                      >
                        {statuses.map((status) => <option key={status}>{status}</option>)}
                      </select>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <form onSubmit={addPost} className="border border-rule p-5 sm:p-6">
        <h3 className="text-xl font-semibold">Add a mock post</h3>
        <p className="mt-1 text-sm text-ink-2">Practice setting up a campaign. The link is displayed only; no API request is made.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className={fieldClass}>Platform
            <select className={inputClass} value={platform} onChange={(event) => {
              const next = platforms.find((name) => name === event.target.value);
              if (next) setPlatform(next);
            }}>{platforms.map((name) => <option key={name}>{name}</option>)}</select>
          </label>
          <label className={fieldClass}>Company <input className={inputClass} value={company} onChange={(event) => setCompany(event.target.value)} maxLength={100} required /></label>
          <label className={fieldClass}>Product <input className={inputClass} value={product} onChange={(event) => setProduct(event.target.value)} maxLength={100} required /></label>
          <label className={fieldClass}>Spokesperson <input className={inputClass} value={spokesperson} onChange={(event) => setSpokesperson(event.target.value)} maxLength={100} required /></label>
          <label className={`${fieldClass} sm:col-span-2`}>Post URL <input className={inputClass} type="url" value={url} onChange={(event) => setUrl(event.target.value)} maxLength={500} required placeholder="https://…" /></label>
        </div>
        {error && <p role="alert" className="mt-3 text-sm text-ink">{error}</p>}
        <button type="submit" className={`${buttonClass('solid', 'sm')} mt-5`}>Add mock post</button>
      </form>
    </div>
  );
}
