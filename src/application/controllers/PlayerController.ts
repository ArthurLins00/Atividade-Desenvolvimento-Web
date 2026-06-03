import { Request, Response } from "express";
import { PlayerRepository } from "../../infrastructure/repositories/player.repository.js";

const playerRepo = new PlayerRepository();

export class PlayerController {
  list = async (req: Request, res: Response) => {
    try {
      // dica: extrair position, nationality, q de req.query
      // chamar playerRepo.list({ position, nationality, q }) e retornar res.json(players)
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      // dica: id vem de req.params.id (converter para número)
      // campos permitidos no body: injured (boolean), club (string)
      // se jogador não existir: res.status(404).json({ error: "Jogador não encontrado" })
      // retornar res.json(updated)
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };
}
