import { useSQLiteContext } from "expo-sqlite";

export interface TargetCreateProps {
  name: string;
  amount: number;
}

export interface TargetResponse {
  id: string;
  name: string;
  amount: number;
}

export interface TargetUpdateProps extends TargetResponse {
  id: string;
}

export interface TargetShowResponse {
  id: string;
  name: string;
  amount: number;
  current: number;
  percentage: number;
}

export interface TransactionResponse {
  id: string;
  name: string;
  amount: number;
  current: number;
  percentage: number;
  created_at: string;
  updated_at: string;
}

export function useTargetDatabase() {
  const database = useSQLiteContext();

  async function create(data: TargetCreateProps): Promise<void> {
    const statement = database.prepareSync(
      "INSERT INTO targets (name, amount) VALUES ($name, $amount)",
    );

    statement.executeAsync({
      $name: data.name,
      $amount: data.amount,
    });
  }

  async function update(data: TargetUpdateProps): Promise<void> {
    const statement = database.prepareSync(
      "UPDATE targets SET name = $name, amount = $amount, updated_at = CURRENT_TIMESTAMP WHERE id = $id",
    );

    statement.executeAsync({
      $name: data.name,
      $amount: data.amount,
      $id: data.id,
    });
  }

  async function remove(id: string): Promise<void> {
    await database.runAsync("DELETE FROM targets WHERE id = ?", id);
  }

  async function listBySavedValue(): Promise<TargetShowResponse[]> {
    return database.getAllSync<TargetShowResponse>(
      `SELECT 
        t.id, 
        t.name, 
        t.amount, 
        COALESCE(SUM(tr.amount), 0) as current, 
        CASE 
          WHEN t.amount > 0 THEN (COALESCE(SUM(tr.amount), 0) / t.amount) * 100 
          ELSE 0 
        END as percentage,
        t.created_at,
        t.updated_at
      FROM targets t 
      LEFT JOIN transactions tr ON t.id = tr.target_id 
      GROUP BY t.id, t.name, t.amount
      ORDER BY percentage DESC`,
    );
  }

  async function show(id: string): Promise<TargetShowResponse> {
    return database.getFirstSync<TargetShowResponse>(
      `SELECT 
        t.id, 
        t.name, 
        t.amount, 
        COALESCE(SUM(tr.amount), 0) as current, 
        CASE 
          WHEN t.amount > 0 THEN (COALESCE(SUM(tr.amount), 0) / t.amount) * 100 
          ELSE 0 
        END as percentage,
        t.created_at,
        t.updated_at
      FROM targets t 
      LEFT JOIN transactions tr ON t.id = tr.target_id 
      WHERE t.id = ${id}`,
    );
  }

  function getTransactions(id: string): TransactionResponse[] {
    return database.getAllSync(
      `SELECT 
        t.id, 
        t.name, 
        t.amount, 
        COALESCE(SUM(tr.amount), 0) as current, 
        CASE 
          WHEN t.amount > 0 THEN (COALESCE(SUM(tr.amount), 0) / t.amount) * 100 
          ELSE 0 
        END as percentage,
        t.created_at,
        t.updated_at
      FROM targets t 
      LEFT JOIN transactions tr ON t.id = tr.target_id 
      WHERE t.id = ${id}`,
    );
  }

  return {
    create,
    update,
    remove,
    listBySavedValue,
    show,
    getTransactions,
  };
}
