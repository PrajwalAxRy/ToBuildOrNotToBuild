import { Check, Cross } from '@/components/ui/icons';
import { VERIFY_FRAGMENT } from '@/lib/content/landing';

type Case = {
  finding: string;
  excerpt: string;
  url: string;
  result: string;
};

/**
 * The verification check, shown happening.
 *
 * Both outcomes are on screen because only the pair proves anything: a page
 * that shows the check passing has shown you a claim, while a page that shows
 * it failing has shown you the mechanism. The second block is the argument.
 *
 * The excerpt sits in a well — the deepest recess in the system — because it is
 * quoted source text rather than our writing, and it is set in sans rather than
 * mono: the metadata layer is uppercase mono and never carries a sentence.
 */
function VerifyCase({ item, passed }: { item: Case; passed: boolean }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="rl-meta-xs rl-t-body">Finding</p>
      <p className={passed ? 'rl-sm rl-t-ink' : 'rl-sm rl-t-body'}>{item.finding}</p>

      <div className="rl-well rl-well--nested px-3.5 py-3">
        <p className="rl-meta-xs rl-t-body">Excerpt checked against the fetched page</p>
        <p className="rl-xs mt-1.5">“{item.excerpt}”</p>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="rl-meta-xs rl-t-body truncate">{item.url}</span>
        {passed ? (
          <span className="rl-chip rl-chip--positive">
            <Check size={10} />
            {item.result}
          </span>
        ) : (
          <span className="rl-chip rl-chip--caution">
            <Cross size={10} />
            {item.result}
          </span>
        )}
      </div>
    </div>
  );
}

export function VerifyFragment() {
  return (
    <div className="rl-panel flex flex-col gap-5 p-5">
      <VerifyCase item={VERIFY_FRAGMENT.pass} passed />
      <hr className="rl-hr" />
      <VerifyCase item={VERIFY_FRAGMENT.fail} passed={false} />
    </div>
  );
}
