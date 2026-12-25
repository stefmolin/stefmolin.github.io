import type Talk from '../../interfaces/talk';
import MarkdownSection from '../sections/markdown-section';

export default function TalkSummary({ talk }: { talk: Talk }) {
  return (
    <div className="sm:mx-4">
      {talk.coverImage && (
        <img
          src={talk.coverImage.src}
          alt={talk.title}
          className="md:float-left md:mr-5 my-2 mx-auto max-w-40 sm:max-w-64 object-cover"
        />
      )}

      <div>
        {talk.description.map((text, index) => (
          <MarkdownSection key={index}>{text}</MarkdownSection>
        ))}
      </div>
    </div>
  );
}
