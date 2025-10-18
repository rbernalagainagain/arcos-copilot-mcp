export interface Adapter<MODEL, DTO> {
  toModel?(dto: DTO): MODEL;
  toDto?(model: MODEL): DTO;
}
