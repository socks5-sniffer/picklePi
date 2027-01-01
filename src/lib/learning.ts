import { Page, PageContent, ProjectContent } from "../types";

const emptyOverview = (content: ProjectContent): PageContent["overview"] => ({
  description: "",
  concepts: [],
  difficulty: content.overview.difficulty,
  estimatedTime: "",
});

const emptyPage = (content: ProjectContent): PageContent => ({
  overview: emptyOverview(content),
  hardwareSetup: { warnings: [], steps: [], explanation: "" },
  code: "",
  codeWalkthrough: [],
  conceptDeepDive: { hardware: "", software: "", connection: "" },
  experimentMode: { tweak: "", logic: "", creative: "" },
  troubleshooting: [],
});

/**
 * Returns the ordered pages for any project. Projects authored without an
 * explicit `pages` array (Levels 14–45) are split into the exact same seven
 * guided pages as Levels 1–13 so navigation is uniform across all 45 lessons.
 */
export function getLessonPages(
  projectId: string,
  content: ProjectContent,
): Page[] {
  if (content.pages && content.pages.length > 0) {
    return content.pages;
  }

  const candidates: Array<{
    id: string;
    title: string;
    content: PageContent;
    include: boolean;
  }> = [
    {
      id: `${projectId}-overview`,
      title: "Project Overview",
      content: { ...emptyPage(content), overview: content.overview },
      include: Boolean(content.overview.description),
    },
    {
      id: `${projectId}-hardware`,
      title: "Hardware Setup",
      content: { ...emptyPage(content), hardwareSetup: content.hardwareSetup },
      include: availableSections(content).hardware,
    },
    {
      id: `${projectId}-code`,
      title: "The Code",
      content: { ...emptyPage(content), code: content.code },
      include: availableSections(content).code,
    },
    {
      id: `${projectId}-walkthrough`,
      title: "Code Walkthrough",
      content: {
        ...emptyPage(content),
        codeWalkthrough: content.codeWalkthrough,
      },
      include: availableSections(content).walkthrough,
    },
    {
      id: `${projectId}-deepdive`,
      title: "Concept Deep Dive",
      content: {
        ...emptyPage(content),
        conceptDeepDive: content.conceptDeepDive,
      },
      include: availableSections(content).deepDive,
    },
    {
      id: `${projectId}-experiments`,
      title: "Experiment Mode",
      content: {
        ...emptyPage(content),
        experimentMode: content.experimentMode,
      },
      include: availableSections(content).experiments,
    },
    {
      id: `${projectId}-troubleshooting`,
      title: "Troubleshooting",
      content: {
        ...emptyPage(content),
        troubleshooting: content.troubleshooting,
      },
      include: availableSections(content).troubleshooting,
    },
  ];

  return candidates
    .filter((page) => page.include)
    .map(({ id, title, content: pageContent }) => ({
      id,
      title,
      content: pageContent,
    }));
}

/** A project without pages still has a complete, usable lesson. */
export function getLessonPage(
  content: ProjectContent,
  index: number,
): PageContent {
  return (index >= 0 ? content.pages?.at(index)?.content : undefined) ?? content;
}

export function clampPageIndex(index: number, pageCount: number): number {
  return Math.max(0, Math.min(index, Math.max(0, pageCount - 1)));
}

export function availableSections(content: PageContent) {
  return {
    hardware:
      content.hardwareSetup.steps.length > 0 ||
      content.hardwareSetup.warnings.length > 0 ||
      Boolean(content.hardwareSetup.explanation),
    code: Boolean(content.code),
    walkthrough: content.codeWalkthrough.length > 0,
    deepDive: Object.values(content.conceptDeepDive).some(Boolean),
    experiments: Object.values(content.experimentMode).some(Boolean),
    troubleshooting: content.troubleshooting.length > 0,
  };
}

export function stepProgress(completed: number, total: number) {
  const safeTotal = Math.max(0, total);
  const doneCount = Math.max(0, Math.min(completed, safeTotal));
  const fraction = safeTotal ? doneCount / safeTotal : 0;
  const widths = [
    "w-0",
    "w-1/12",
    "w-2/12",
    "w-3/12",
    "w-4/12",
    "w-5/12",
    "w-6/12",
    "w-7/12",
    "w-8/12",
    "w-9/12",
    "w-10/12",
    "w-11/12",
    "w-full",
  ];
  return {
    doneCount,
    total: safeTotal,
    allDone: safeTotal > 0 && doneCount === safeTotal,
    widthClass: widths[Math.round(fraction * 12)],
  };
}
