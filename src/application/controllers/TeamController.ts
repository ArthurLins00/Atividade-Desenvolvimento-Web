import { Request, Response } from "express";
import { TeamRepository } from "../../infrastructure/repositories/team.repository.js";

const teamRepo = new TeamRepository();

export class TeamController {
  list = async (_req: Request, res: Response) => {
    try {
      // dica: chamar teamRepo.list() e retornar res.json(teams)
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };

  getConvocation = async (req: Request, res: Response) => {
    try {
      // dica: id vem de req.params.id (converter para número)
      // se team for null: res.status(404).json({ error: "Seleção não encontrada" })
      // retornar res.json(team)
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };
}
