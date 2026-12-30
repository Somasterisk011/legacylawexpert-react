import type { PracticeContent as PracticeContentType } from "../../types/practice";

interface PracticeContentProps {
  content: PracticeContentType[];
}

export default function PracticeContent({ content }: PracticeContentProps) {
  return (
    <div className="space-y-6 md:pl-10 px-8">
      {content.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={index}
                className="text-xl font-semibold bg-(--primary) text-white px-4 py-2"
              >
                {block.value}
              </h2>
            );

          case "title":
            return (
              <h4 key={index} className="text-lg font-semibold">
                {block.value}
              </h4>
            );

          case "paragraph":
            return (
              <p key={index} className="leading-7 text-gray-600">
                {block.value}
              </p>
            );

          case "image":
            return (
              <img
                key={index}
                src={block.src}
                alt={block.alt}
                className="h-100 w-full rounded-xl border-2 border-[#C7A15B] object-cover hover:brightness-70 duration-300"
              />
            );

          case "video":
            return (
              <video
                key={index}
                src={block.src}
                controls
                className="w-1/3 rounded-xl"
              />
            );

          case "list":
            return (
              <ul
                key={index}
                className="list-image-[url(/images/hand-right.png)] space-y-2 pl-10 text-gray-600"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );

          case "doc":
            return (
              <ul
                key={index}
                className="list-image-[url(/images/note.png)] space-y-2 pl-10 text-gray-600"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
