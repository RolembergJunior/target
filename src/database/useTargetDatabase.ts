import { useSQLiteContext } from "expo-sqlite";

export interface TargetCreateProps {
  name: string;
  amount: number;
}

export interface TargetResponse {
  id: string;
  name: string;
  amount: number;
  current: number;
  percentage: number;
}

export function useTargetDatabase() {
  const database = useSQLiteContext();

  async function create(data: TargetCreateProps) {
    const statement = database.prepareSync(
      "INSERT INTO targets (name, amount) VALUES ($name, $amount)",
    );

    statement.executeAsync({
      $name: data.name,
      $amount: data.amount,
    });
  }

  async function update() {
    // TODO: Implement database operation
  }

  async function remove() {
    // TODO: Implement database operation
  }

  function listBySavedValue(): TargetResponse[] {
    return database.getAllSync<TargetResponse>(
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
      ORDER BY current DESC`,
    );
  }

  function show(id: string): TargetResponse {
    return database.getFirstSync<TargetResponse>(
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
  };
}
