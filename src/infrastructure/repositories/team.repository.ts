import { prisma } from "../prisma/index.js";

export class TeamRepository {
  async list() {
    // dica: prisma.team.findMany com orderBy name asc
    // incluir _count de convocations para mostrar total convocados
  }

  async findById(id: number) {
    // dica: prisma.team.findUnique({ where: { id } })
    // include: { convocations: { include: { player: true } } }
  }
}
