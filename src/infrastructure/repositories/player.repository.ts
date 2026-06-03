import { prisma } from "../prisma/index.js";

export class PlayerRepository {
  async list(filters: { position?: string; nationality?: string; q?: string }) {
    // dica: prisma.player.findMany com where dinâmico
    // q deve buscar em name e club com mode: "insensitive"
    // include: { team: true }
  }

  async findById(id: number) {
    // dica: prisma.player.findUnique({ where: { id }, include: { team: true } })
  }

  async update(id: number, data: { injured?: boolean; club?: string }) {
    // dica: prisma.player.update({ where: { id }, data })
  }
}
