import rss from "@astrojs/rss";
import { SITE } from "@config";
import { articlesForIssue, getEditorial } from "@utils/editorial";
import { issuePath } from "@utils/paths";
import { mediaNamespace, rssCover } from "@utils/rss";

export async function GET() {
  const publication = await getEditorial();
  return rss({
    title: SITE.title,
    description: SITE.desc,
    site: SITE.website,
    xmlns: mediaNamespace,
    items: await Promise.all(
      publication.issues.map(async ({ id, data }) => {
        const lead = data.lead && publication.articlesById.get(data.lead.id);
        const titles = articlesForIssue(publication, id).map(({ data }) =>
          data.series
            ? `${publication.serialsById.get(data.series.id)!.data.title} — ${data.title}`
            : data.title
        );
        return {
          link: issuePath(data.number),
          title: lead?.data.title ?? `Sayı ${data.number}`,
          description: titles.join(" · "),
          pubDate: data.date,
          customData: await rssCover(data.cover),
        };
      })
    ),
  });
}
