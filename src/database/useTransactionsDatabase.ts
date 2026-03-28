import { useSQLiteContext } from "expo-sqlite";

export interface TransactionsCreatePayload {
  target_id: string;
  amount: number;
  observation?: string;
}

export interface TransactionResponse {
  id: string;
  target_id: string;
  amount: number;
  observation?: string;
  created_at: string;
  updated_at: string;
}

export interface SummaryResponse {
  total: number;
  input: number;
  output: number;
}

export function useTransactionsDatabase() {
  const database = useSQLiteContext();

  async function create(data: TransactionsCreatePayload) {
    const statement = database.prepareSync(
      "INSERT INTO transactions (target_id, amount, observation) VALUES ($target_id, $amount, $observation)",
    );

    statement.executeSync({
      $target_id: data.target_id,
      $amount: data.amount,
      $observation: data.observation,
    });
  }

  async function remove(id: string) {
    await database.runAsync("DELETE FROM transactions WHERE id = ?", id);
  }

  async function listByTargetId(id: string): Promise<TransactionResponse[]> {
    return database.getAllSync<TransactionResponse>(
      `SELECT * FROM transactions WHERE target_id = ${id} ORDER BY created_at DESC`,
    );
  }

  async function summary(): Promise<SummaryResponse> {
    return database.getFirstSync<SummaryResponse>(
      `SELECT 
        SUM(amount) as total,
        COALESCE(SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END), 0) as input,
        COALESCE(SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END), 0) as output
       FROM transactions`,
    );
  }

  return {
    create,
    remove,
    listByTargetId,
    summary,
  };
}
