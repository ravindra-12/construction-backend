import prisma from "../../config/prisma";

export const createProject = async (data: any) => {
  const client = await prisma.client.findUnique({
    where: {
      id: data.clientId,
    },
  });

  if (!client) {
    throw new Error("Client not found");
  }

  if (data.managerId) {
    const manager = await prisma.user.findUnique({
      where: {
        id: data.managerId,
      },
    });

    if (!manager) {
      throw new Error("Manager not found");
    }
  }

  const project = await prisma.project.create({
    data: {
      title: data.title,

      description: data.description,

      location: data.location,

      budget: data.budget,

      startDate: data.startDate ? new Date(data.startDate) : null,

      endDate: data.endDate ? new Date(data.endDate) : null,

      status: data.status ?? "PENDING",

      clientId: data.clientId,

      managerId: data.managerId,
    },

    include: {
      client: true,
      manager: true,
    },
  });

  return project;
};
