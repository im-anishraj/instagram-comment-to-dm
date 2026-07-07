import { notFound } from "next/navigation";

import CampaignForm from "@/components/campaigns/CampaignForm";
import { prisma } from "@/lib/db/client";
import { getCurrentWorkspaceContext } from "@/lib/workspace-access";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditCampaignPage({
  params,
}: PageProps) {
  const context = await getCurrentWorkspaceContext();

  if (!context) {
    notFound();
  }

  const { id } = await params;

  const automation = await prisma.automation.findFirst({
    where: {
      id,
      workspaceId: context.workspaceId,
    },
    include: {
      trackedLinks: {
        select: {
          destinationUrl: true,
        },
      },
    },
  });

  if (!automation) {
    notFound();
  }

  return (
    <CampaignForm
      mode="edit"
      automation={automation}
    />
  );
}
