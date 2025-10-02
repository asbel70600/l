
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Simulation
 * 
 */
export type Simulation = $Result.DefaultSelection<Prisma.$SimulationPayload>
/**
 * Model LiquidAsset
 * 
 */
export type LiquidAsset = $Result.DefaultSelection<Prisma.$LiquidAssetPayload>
/**
 * Model Property
 * 
 */
export type Property = $Result.DefaultSelection<Prisma.$PropertyPayload>
/**
 * Model PropertyFinancing
 * 
 */
export type PropertyFinancing = $Result.DefaultSelection<Prisma.$PropertyFinancingPayload>
/**
 * Model Transaction
 * 
 */
export type Transaction = $Result.DefaultSelection<Prisma.$TransactionPayload>
/**
 * Model PeriodicTransaction
 * 
 */
export type PeriodicTransaction = $Result.DefaultSelection<Prisma.$PeriodicTransactionPayload>
/**
 * Model Insurance
 * 
 */
export type Insurance = $Result.DefaultSelection<Prisma.$InsurancePayload>
/**
 * Model Insurance_Simulation
 * 
 */
export type Insurance_Simulation = $Result.DefaultSelection<Prisma.$Insurance_SimulationPayload>
/**
 * Model Transaction_Simulation
 * 
 */
export type Transaction_Simulation = $Result.DefaultSelection<Prisma.$Transaction_SimulationPayload>
/**
 * Model LiquidAsset_Simulation
 * 
 */
export type LiquidAsset_Simulation = $Result.DefaultSelection<Prisma.$LiquidAsset_SimulationPayload>
/**
 * Model Property_Simulation
 * 
 */
export type Property_Simulation = $Result.DefaultSelection<Prisma.$Property_SimulationPayload>
/**
 * Model PeriodicTransaction_Simulation
 * 
 */
export type PeriodicTransaction_Simulation = $Result.DefaultSelection<Prisma.$PeriodicTransaction_SimulationPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const SimulationType: {
  SAVE: 'SAVE',
  LEGACY: 'LEGACY'
};

export type SimulationType = (typeof SimulationType)[keyof typeof SimulationType]


export const TransactionType: {
  INCOME: 'INCOME',
  EXPENSE: 'EXPENSE'
};

export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType]


export const Frequency: {
  ONE_TIME: 'ONE_TIME',
  MONTHLY: 'MONTHLY',
  ANNUAL: 'ANNUAL'
};

export type Frequency = (typeof Frequency)[keyof typeof Frequency]


export const InsuranceType: {
  LIFE: 'LIFE',
  DISABILITY: 'DISABILITY'
};

export type InsuranceType = (typeof InsuranceType)[keyof typeof InsuranceType]

}

export type SimulationType = $Enums.SimulationType

export const SimulationType: typeof $Enums.SimulationType

export type TransactionType = $Enums.TransactionType

export const TransactionType: typeof $Enums.TransactionType

export type Frequency = $Enums.Frequency

export const Frequency: typeof $Enums.Frequency

export type InsuranceType = $Enums.InsuranceType

export const InsuranceType: typeof $Enums.InsuranceType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.simulation`: Exposes CRUD operations for the **Simulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Simulations
    * const simulations = await prisma.simulation.findMany()
    * ```
    */
  get simulation(): Prisma.SimulationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.liquidAsset`: Exposes CRUD operations for the **LiquidAsset** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LiquidAssets
    * const liquidAssets = await prisma.liquidAsset.findMany()
    * ```
    */
  get liquidAsset(): Prisma.LiquidAssetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.property`: Exposes CRUD operations for the **Property** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Properties
    * const properties = await prisma.property.findMany()
    * ```
    */
  get property(): Prisma.PropertyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.propertyFinancing`: Exposes CRUD operations for the **PropertyFinancing** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PropertyFinancings
    * const propertyFinancings = await prisma.propertyFinancing.findMany()
    * ```
    */
  get propertyFinancing(): Prisma.PropertyFinancingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaction`: Exposes CRUD operations for the **Transaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transactions
    * const transactions = await prisma.transaction.findMany()
    * ```
    */
  get transaction(): Prisma.TransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.periodicTransaction`: Exposes CRUD operations for the **PeriodicTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PeriodicTransactions
    * const periodicTransactions = await prisma.periodicTransaction.findMany()
    * ```
    */
  get periodicTransaction(): Prisma.PeriodicTransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.insurance`: Exposes CRUD operations for the **Insurance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Insurances
    * const insurances = await prisma.insurance.findMany()
    * ```
    */
  get insurance(): Prisma.InsuranceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.insurance_Simulation`: Exposes CRUD operations for the **Insurance_Simulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Insurance_Simulations
    * const insurance_Simulations = await prisma.insurance_Simulation.findMany()
    * ```
    */
  get insurance_Simulation(): Prisma.Insurance_SimulationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaction_Simulation`: Exposes CRUD operations for the **Transaction_Simulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transaction_Simulations
    * const transaction_Simulations = await prisma.transaction_Simulation.findMany()
    * ```
    */
  get transaction_Simulation(): Prisma.Transaction_SimulationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.liquidAsset_Simulation`: Exposes CRUD operations for the **LiquidAsset_Simulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LiquidAsset_Simulations
    * const liquidAsset_Simulations = await prisma.liquidAsset_Simulation.findMany()
    * ```
    */
  get liquidAsset_Simulation(): Prisma.LiquidAsset_SimulationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.property_Simulation`: Exposes CRUD operations for the **Property_Simulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Property_Simulations
    * const property_Simulations = await prisma.property_Simulation.findMany()
    * ```
    */
  get property_Simulation(): Prisma.Property_SimulationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.periodicTransaction_Simulation`: Exposes CRUD operations for the **PeriodicTransaction_Simulation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PeriodicTransaction_Simulations
    * const periodicTransaction_Simulations = await prisma.periodicTransaction_Simulation.findMany()
    * ```
    */
  get periodicTransaction_Simulation(): Prisma.PeriodicTransaction_SimulationDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.3
   * Query Engine version: bb420e667c1820a8c05a38023385f6cc7ef8e83a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Simulation: 'Simulation',
    LiquidAsset: 'LiquidAsset',
    Property: 'Property',
    PropertyFinancing: 'PropertyFinancing',
    Transaction: 'Transaction',
    PeriodicTransaction: 'PeriodicTransaction',
    Insurance: 'Insurance',
    Insurance_Simulation: 'Insurance_Simulation',
    Transaction_Simulation: 'Transaction_Simulation',
    LiquidAsset_Simulation: 'LiquidAsset_Simulation',
    Property_Simulation: 'Property_Simulation',
    PeriodicTransaction_Simulation: 'PeriodicTransaction_Simulation'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "simulation" | "liquidAsset" | "property" | "propertyFinancing" | "transaction" | "periodicTransaction" | "insurance" | "insurance_Simulation" | "transaction_Simulation" | "liquidAsset_Simulation" | "property_Simulation" | "periodicTransaction_Simulation"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Simulation: {
        payload: Prisma.$SimulationPayload<ExtArgs>
        fields: Prisma.SimulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SimulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SimulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>
          }
          findFirst: {
            args: Prisma.SimulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SimulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>
          }
          findMany: {
            args: Prisma.SimulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>[]
          }
          create: {
            args: Prisma.SimulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>
          }
          createMany: {
            args: Prisma.SimulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SimulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>[]
          }
          delete: {
            args: Prisma.SimulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>
          }
          update: {
            args: Prisma.SimulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>
          }
          deleteMany: {
            args: Prisma.SimulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SimulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SimulationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>[]
          }
          upsert: {
            args: Prisma.SimulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationPayload>
          }
          aggregate: {
            args: Prisma.SimulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSimulation>
          }
          groupBy: {
            args: Prisma.SimulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<SimulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.SimulationCountArgs<ExtArgs>
            result: $Utils.Optional<SimulationCountAggregateOutputType> | number
          }
        }
      }
      LiquidAsset: {
        payload: Prisma.$LiquidAssetPayload<ExtArgs>
        fields: Prisma.LiquidAssetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LiquidAssetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LiquidAssetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>
          }
          findFirst: {
            args: Prisma.LiquidAssetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LiquidAssetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>
          }
          findMany: {
            args: Prisma.LiquidAssetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>[]
          }
          create: {
            args: Prisma.LiquidAssetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>
          }
          createMany: {
            args: Prisma.LiquidAssetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LiquidAssetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>[]
          }
          delete: {
            args: Prisma.LiquidAssetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>
          }
          update: {
            args: Prisma.LiquidAssetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>
          }
          deleteMany: {
            args: Prisma.LiquidAssetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LiquidAssetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LiquidAssetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>[]
          }
          upsert: {
            args: Prisma.LiquidAssetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAssetPayload>
          }
          aggregate: {
            args: Prisma.LiquidAssetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLiquidAsset>
          }
          groupBy: {
            args: Prisma.LiquidAssetGroupByArgs<ExtArgs>
            result: $Utils.Optional<LiquidAssetGroupByOutputType>[]
          }
          count: {
            args: Prisma.LiquidAssetCountArgs<ExtArgs>
            result: $Utils.Optional<LiquidAssetCountAggregateOutputType> | number
          }
        }
      }
      Property: {
        payload: Prisma.$PropertyPayload<ExtArgs>
        fields: Prisma.PropertyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PropertyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PropertyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>
          }
          findFirst: {
            args: Prisma.PropertyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PropertyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>
          }
          findMany: {
            args: Prisma.PropertyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>[]
          }
          create: {
            args: Prisma.PropertyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>
          }
          createMany: {
            args: Prisma.PropertyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PropertyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>[]
          }
          delete: {
            args: Prisma.PropertyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>
          }
          update: {
            args: Prisma.PropertyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>
          }
          deleteMany: {
            args: Prisma.PropertyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PropertyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PropertyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>[]
          }
          upsert: {
            args: Prisma.PropertyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyPayload>
          }
          aggregate: {
            args: Prisma.PropertyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProperty>
          }
          groupBy: {
            args: Prisma.PropertyGroupByArgs<ExtArgs>
            result: $Utils.Optional<PropertyGroupByOutputType>[]
          }
          count: {
            args: Prisma.PropertyCountArgs<ExtArgs>
            result: $Utils.Optional<PropertyCountAggregateOutputType> | number
          }
        }
      }
      PropertyFinancing: {
        payload: Prisma.$PropertyFinancingPayload<ExtArgs>
        fields: Prisma.PropertyFinancingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PropertyFinancingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PropertyFinancingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>
          }
          findFirst: {
            args: Prisma.PropertyFinancingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PropertyFinancingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>
          }
          findMany: {
            args: Prisma.PropertyFinancingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>[]
          }
          create: {
            args: Prisma.PropertyFinancingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>
          }
          createMany: {
            args: Prisma.PropertyFinancingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PropertyFinancingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>[]
          }
          delete: {
            args: Prisma.PropertyFinancingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>
          }
          update: {
            args: Prisma.PropertyFinancingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>
          }
          deleteMany: {
            args: Prisma.PropertyFinancingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PropertyFinancingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PropertyFinancingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>[]
          }
          upsert: {
            args: Prisma.PropertyFinancingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropertyFinancingPayload>
          }
          aggregate: {
            args: Prisma.PropertyFinancingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePropertyFinancing>
          }
          groupBy: {
            args: Prisma.PropertyFinancingGroupByArgs<ExtArgs>
            result: $Utils.Optional<PropertyFinancingGroupByOutputType>[]
          }
          count: {
            args: Prisma.PropertyFinancingCountArgs<ExtArgs>
            result: $Utils.Optional<PropertyFinancingCountAggregateOutputType> | number
          }
        }
      }
      Transaction: {
        payload: Prisma.$TransactionPayload<ExtArgs>
        fields: Prisma.TransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findFirst: {
            args: Prisma.TransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findMany: {
            args: Prisma.TransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          create: {
            args: Prisma.TransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          createMany: {
            args: Prisma.TransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          delete: {
            args: Prisma.TransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          update: {
            args: Prisma.TransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          deleteMany: {
            args: Prisma.TransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          upsert: {
            args: Prisma.TransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          aggregate: {
            args: Prisma.TransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaction>
          }
          groupBy: {
            args: Prisma.TransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionCountAggregateOutputType> | number
          }
        }
      }
      PeriodicTransaction: {
        payload: Prisma.$PeriodicTransactionPayload<ExtArgs>
        fields: Prisma.PeriodicTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PeriodicTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PeriodicTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>
          }
          findFirst: {
            args: Prisma.PeriodicTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PeriodicTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>
          }
          findMany: {
            args: Prisma.PeriodicTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>[]
          }
          create: {
            args: Prisma.PeriodicTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>
          }
          createMany: {
            args: Prisma.PeriodicTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PeriodicTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>[]
          }
          delete: {
            args: Prisma.PeriodicTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>
          }
          update: {
            args: Prisma.PeriodicTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>
          }
          deleteMany: {
            args: Prisma.PeriodicTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PeriodicTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PeriodicTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>[]
          }
          upsert: {
            args: Prisma.PeriodicTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransactionPayload>
          }
          aggregate: {
            args: Prisma.PeriodicTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePeriodicTransaction>
          }
          groupBy: {
            args: Prisma.PeriodicTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<PeriodicTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.PeriodicTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<PeriodicTransactionCountAggregateOutputType> | number
          }
        }
      }
      Insurance: {
        payload: Prisma.$InsurancePayload<ExtArgs>
        fields: Prisma.InsuranceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InsuranceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InsuranceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>
          }
          findFirst: {
            args: Prisma.InsuranceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InsuranceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>
          }
          findMany: {
            args: Prisma.InsuranceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>[]
          }
          create: {
            args: Prisma.InsuranceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>
          }
          createMany: {
            args: Prisma.InsuranceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InsuranceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>[]
          }
          delete: {
            args: Prisma.InsuranceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>
          }
          update: {
            args: Prisma.InsuranceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>
          }
          deleteMany: {
            args: Prisma.InsuranceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InsuranceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InsuranceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>[]
          }
          upsert: {
            args: Prisma.InsuranceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InsurancePayload>
          }
          aggregate: {
            args: Prisma.InsuranceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInsurance>
          }
          groupBy: {
            args: Prisma.InsuranceGroupByArgs<ExtArgs>
            result: $Utils.Optional<InsuranceGroupByOutputType>[]
          }
          count: {
            args: Prisma.InsuranceCountArgs<ExtArgs>
            result: $Utils.Optional<InsuranceCountAggregateOutputType> | number
          }
        }
      }
      Insurance_Simulation: {
        payload: Prisma.$Insurance_SimulationPayload<ExtArgs>
        fields: Prisma.Insurance_SimulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Insurance_SimulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Insurance_SimulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>
          }
          findFirst: {
            args: Prisma.Insurance_SimulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Insurance_SimulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>
          }
          findMany: {
            args: Prisma.Insurance_SimulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>[]
          }
          create: {
            args: Prisma.Insurance_SimulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>
          }
          createMany: {
            args: Prisma.Insurance_SimulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.Insurance_SimulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>[]
          }
          delete: {
            args: Prisma.Insurance_SimulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>
          }
          update: {
            args: Prisma.Insurance_SimulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>
          }
          deleteMany: {
            args: Prisma.Insurance_SimulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Insurance_SimulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.Insurance_SimulationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>[]
          }
          upsert: {
            args: Prisma.Insurance_SimulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Insurance_SimulationPayload>
          }
          aggregate: {
            args: Prisma.Insurance_SimulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInsurance_Simulation>
          }
          groupBy: {
            args: Prisma.Insurance_SimulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<Insurance_SimulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.Insurance_SimulationCountArgs<ExtArgs>
            result: $Utils.Optional<Insurance_SimulationCountAggregateOutputType> | number
          }
        }
      }
      Transaction_Simulation: {
        payload: Prisma.$Transaction_SimulationPayload<ExtArgs>
        fields: Prisma.Transaction_SimulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Transaction_SimulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Transaction_SimulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>
          }
          findFirst: {
            args: Prisma.Transaction_SimulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Transaction_SimulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>
          }
          findMany: {
            args: Prisma.Transaction_SimulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>[]
          }
          create: {
            args: Prisma.Transaction_SimulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>
          }
          createMany: {
            args: Prisma.Transaction_SimulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.Transaction_SimulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>[]
          }
          delete: {
            args: Prisma.Transaction_SimulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>
          }
          update: {
            args: Prisma.Transaction_SimulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>
          }
          deleteMany: {
            args: Prisma.Transaction_SimulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Transaction_SimulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.Transaction_SimulationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>[]
          }
          upsert: {
            args: Prisma.Transaction_SimulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Transaction_SimulationPayload>
          }
          aggregate: {
            args: Prisma.Transaction_SimulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaction_Simulation>
          }
          groupBy: {
            args: Prisma.Transaction_SimulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<Transaction_SimulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.Transaction_SimulationCountArgs<ExtArgs>
            result: $Utils.Optional<Transaction_SimulationCountAggregateOutputType> | number
          }
        }
      }
      LiquidAsset_Simulation: {
        payload: Prisma.$LiquidAsset_SimulationPayload<ExtArgs>
        fields: Prisma.LiquidAsset_SimulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LiquidAsset_SimulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LiquidAsset_SimulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>
          }
          findFirst: {
            args: Prisma.LiquidAsset_SimulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LiquidAsset_SimulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>
          }
          findMany: {
            args: Prisma.LiquidAsset_SimulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>[]
          }
          create: {
            args: Prisma.LiquidAsset_SimulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>
          }
          createMany: {
            args: Prisma.LiquidAsset_SimulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LiquidAsset_SimulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>[]
          }
          delete: {
            args: Prisma.LiquidAsset_SimulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>
          }
          update: {
            args: Prisma.LiquidAsset_SimulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>
          }
          deleteMany: {
            args: Prisma.LiquidAsset_SimulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LiquidAsset_SimulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LiquidAsset_SimulationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>[]
          }
          upsert: {
            args: Prisma.LiquidAsset_SimulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LiquidAsset_SimulationPayload>
          }
          aggregate: {
            args: Prisma.LiquidAsset_SimulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLiquidAsset_Simulation>
          }
          groupBy: {
            args: Prisma.LiquidAsset_SimulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<LiquidAsset_SimulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.LiquidAsset_SimulationCountArgs<ExtArgs>
            result: $Utils.Optional<LiquidAsset_SimulationCountAggregateOutputType> | number
          }
        }
      }
      Property_Simulation: {
        payload: Prisma.$Property_SimulationPayload<ExtArgs>
        fields: Prisma.Property_SimulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Property_SimulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Property_SimulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>
          }
          findFirst: {
            args: Prisma.Property_SimulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Property_SimulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>
          }
          findMany: {
            args: Prisma.Property_SimulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>[]
          }
          create: {
            args: Prisma.Property_SimulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>
          }
          createMany: {
            args: Prisma.Property_SimulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.Property_SimulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>[]
          }
          delete: {
            args: Prisma.Property_SimulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>
          }
          update: {
            args: Prisma.Property_SimulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>
          }
          deleteMany: {
            args: Prisma.Property_SimulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Property_SimulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.Property_SimulationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>[]
          }
          upsert: {
            args: Prisma.Property_SimulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Property_SimulationPayload>
          }
          aggregate: {
            args: Prisma.Property_SimulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProperty_Simulation>
          }
          groupBy: {
            args: Prisma.Property_SimulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<Property_SimulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.Property_SimulationCountArgs<ExtArgs>
            result: $Utils.Optional<Property_SimulationCountAggregateOutputType> | number
          }
        }
      }
      PeriodicTransaction_Simulation: {
        payload: Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>
        fields: Prisma.PeriodicTransaction_SimulationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PeriodicTransaction_SimulationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PeriodicTransaction_SimulationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>
          }
          findFirst: {
            args: Prisma.PeriodicTransaction_SimulationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PeriodicTransaction_SimulationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>
          }
          findMany: {
            args: Prisma.PeriodicTransaction_SimulationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>[]
          }
          create: {
            args: Prisma.PeriodicTransaction_SimulationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>
          }
          createMany: {
            args: Prisma.PeriodicTransaction_SimulationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PeriodicTransaction_SimulationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>[]
          }
          delete: {
            args: Prisma.PeriodicTransaction_SimulationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>
          }
          update: {
            args: Prisma.PeriodicTransaction_SimulationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>
          }
          deleteMany: {
            args: Prisma.PeriodicTransaction_SimulationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PeriodicTransaction_SimulationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PeriodicTransaction_SimulationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>[]
          }
          upsert: {
            args: Prisma.PeriodicTransaction_SimulationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriodicTransaction_SimulationPayload>
          }
          aggregate: {
            args: Prisma.PeriodicTransaction_SimulationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePeriodicTransaction_Simulation>
          }
          groupBy: {
            args: Prisma.PeriodicTransaction_SimulationGroupByArgs<ExtArgs>
            result: $Utils.Optional<PeriodicTransaction_SimulationGroupByOutputType>[]
          }
          count: {
            args: Prisma.PeriodicTransaction_SimulationCountArgs<ExtArgs>
            result: $Utils.Optional<PeriodicTransaction_SimulationCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    simulation?: SimulationOmit
    liquidAsset?: LiquidAssetOmit
    property?: PropertyOmit
    propertyFinancing?: PropertyFinancingOmit
    transaction?: TransactionOmit
    periodicTransaction?: PeriodicTransactionOmit
    insurance?: InsuranceOmit
    insurance_Simulation?: Insurance_SimulationOmit
    transaction_Simulation?: Transaction_SimulationOmit
    liquidAsset_Simulation?: LiquidAsset_SimulationOmit
    property_Simulation?: Property_SimulationOmit
    periodicTransaction_Simulation?: PeriodicTransaction_SimulationOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    simulations: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | UserCountOutputTypeCountSimulationsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSimulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SimulationWhereInput
  }


  /**
   * Count Type SimulationCountOutputType
   */

  export type SimulationCountOutputType = {
    children: number
    liquidAssets: number
    properties: number
    transactions: number
    insurances: number
    PeriodicTransaction_Simulation: number
  }

  export type SimulationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    children?: boolean | SimulationCountOutputTypeCountChildrenArgs
    liquidAssets?: boolean | SimulationCountOutputTypeCountLiquidAssetsArgs
    properties?: boolean | SimulationCountOutputTypeCountPropertiesArgs
    transactions?: boolean | SimulationCountOutputTypeCountTransactionsArgs
    insurances?: boolean | SimulationCountOutputTypeCountInsurancesArgs
    PeriodicTransaction_Simulation?: boolean | SimulationCountOutputTypeCountPeriodicTransaction_SimulationArgs
  }

  // Custom InputTypes
  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationCountOutputType
     */
    select?: SimulationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeCountChildrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SimulationWhereInput
  }

  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeCountLiquidAssetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LiquidAsset_SimulationWhereInput
  }

  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeCountPropertiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Property_SimulationWhereInput
  }

  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Transaction_SimulationWhereInput
  }

  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeCountInsurancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Insurance_SimulationWhereInput
  }

  /**
   * SimulationCountOutputType without action
   */
  export type SimulationCountOutputTypeCountPeriodicTransaction_SimulationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PeriodicTransaction_SimulationWhereInput
  }


  /**
   * Count Type LiquidAssetCountOutputType
   */

  export type LiquidAssetCountOutputType = {
    simulations: number
  }

  export type LiquidAssetCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | LiquidAssetCountOutputTypeCountSimulationsArgs
  }

  // Custom InputTypes
  /**
   * LiquidAssetCountOutputType without action
   */
  export type LiquidAssetCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAssetCountOutputType
     */
    select?: LiquidAssetCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LiquidAssetCountOutputType without action
   */
  export type LiquidAssetCountOutputTypeCountSimulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LiquidAsset_SimulationWhereInput
  }


  /**
   * Count Type PropertyCountOutputType
   */

  export type PropertyCountOutputType = {
    simulations: number
  }

  export type PropertyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | PropertyCountOutputTypeCountSimulationsArgs
  }

  // Custom InputTypes
  /**
   * PropertyCountOutputType without action
   */
  export type PropertyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyCountOutputType
     */
    select?: PropertyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PropertyCountOutputType without action
   */
  export type PropertyCountOutputTypeCountSimulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Property_SimulationWhereInput
  }


  /**
   * Count Type TransactionCountOutputType
   */

  export type TransactionCountOutputType = {
    simulations: number
  }

  export type TransactionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | TransactionCountOutputTypeCountSimulationsArgs
  }

  // Custom InputTypes
  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCountOutputType
     */
    select?: TransactionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeCountSimulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Transaction_SimulationWhereInput
  }


  /**
   * Count Type PeriodicTransactionCountOutputType
   */

  export type PeriodicTransactionCountOutputType = {
    PeriodicTransaction_Simulation: number
  }

  export type PeriodicTransactionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    PeriodicTransaction_Simulation?: boolean | PeriodicTransactionCountOutputTypeCountPeriodicTransaction_SimulationArgs
  }

  // Custom InputTypes
  /**
   * PeriodicTransactionCountOutputType without action
   */
  export type PeriodicTransactionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransactionCountOutputType
     */
    select?: PeriodicTransactionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PeriodicTransactionCountOutputType without action
   */
  export type PeriodicTransactionCountOutputTypeCountPeriodicTransaction_SimulationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PeriodicTransaction_SimulationWhereInput
  }


  /**
   * Count Type InsuranceCountOutputType
   */

  export type InsuranceCountOutputType = {
    simulations: number
  }

  export type InsuranceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | InsuranceCountOutputTypeCountSimulationsArgs
  }

  // Custom InputTypes
  /**
   * InsuranceCountOutputType without action
   */
  export type InsuranceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InsuranceCountOutputType
     */
    select?: InsuranceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InsuranceCountOutputType without action
   */
  export type InsuranceCountOutputTypeCountSimulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Insurance_SimulationWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    birth_date: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    birth_date: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    birth_date: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    birth_date?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    birth_date?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    birth_date?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string
    birth_date: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    birth_date?: boolean
    simulations?: boolean | User$simulationsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    birth_date?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    birth_date?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    birth_date?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "birth_date", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | User$simulationsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      simulations: Prisma.$SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      birth_date: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulations<T extends User$simulationsArgs<ExtArgs> = {}>(args?: Subset<T, User$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly name: FieldRef<"User", 'String'>
    readonly birth_date: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.simulations
   */
  export type User$simulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    where?: SimulationWhereInput
    orderBy?: SimulationOrderByWithRelationInput | SimulationOrderByWithRelationInput[]
    cursor?: SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SimulationScalarFieldEnum | SimulationScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Simulation
   */

  export type AggregateSimulation = {
    _count: SimulationCountAggregateOutputType | null
    _avg: SimulationAvgAggregateOutputType | null
    _sum: SimulationSumAggregateOutputType | null
    _min: SimulationMinAggregateOutputType | null
    _max: SimulationMaxAggregateOutputType | null
  }

  export type SimulationAvgAggregateOutputType = {
    id: number | null
    parentId: number | null
    userId: number | null
  }

  export type SimulationSumAggregateOutputType = {
    id: number | null
    parentId: number | null
    userId: number | null
  }

  export type SimulationMinAggregateOutputType = {
    id: number | null
    name: string | null
    start_date: Date | null
    type: $Enums.SimulationType | null
    parentId: number | null
    userId: number | null
  }

  export type SimulationMaxAggregateOutputType = {
    id: number | null
    name: string | null
    start_date: Date | null
    type: $Enums.SimulationType | null
    parentId: number | null
    userId: number | null
  }

  export type SimulationCountAggregateOutputType = {
    id: number
    name: number
    start_date: number
    type: number
    parentId: number
    userId: number
    _all: number
  }


  export type SimulationAvgAggregateInputType = {
    id?: true
    parentId?: true
    userId?: true
  }

  export type SimulationSumAggregateInputType = {
    id?: true
    parentId?: true
    userId?: true
  }

  export type SimulationMinAggregateInputType = {
    id?: true
    name?: true
    start_date?: true
    type?: true
    parentId?: true
    userId?: true
  }

  export type SimulationMaxAggregateInputType = {
    id?: true
    name?: true
    start_date?: true
    type?: true
    parentId?: true
    userId?: true
  }

  export type SimulationCountAggregateInputType = {
    id?: true
    name?: true
    start_date?: true
    type?: true
    parentId?: true
    userId?: true
    _all?: true
  }

  export type SimulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Simulation to aggregate.
     */
    where?: SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Simulations to fetch.
     */
    orderBy?: SimulationOrderByWithRelationInput | SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Simulations
    **/
    _count?: true | SimulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SimulationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SimulationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SimulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SimulationMaxAggregateInputType
  }

  export type GetSimulationAggregateType<T extends SimulationAggregateArgs> = {
        [P in keyof T & keyof AggregateSimulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSimulation[P]>
      : GetScalarType<T[P], AggregateSimulation[P]>
  }




  export type SimulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SimulationWhereInput
    orderBy?: SimulationOrderByWithAggregationInput | SimulationOrderByWithAggregationInput[]
    by: SimulationScalarFieldEnum[] | SimulationScalarFieldEnum
    having?: SimulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SimulationCountAggregateInputType | true
    _avg?: SimulationAvgAggregateInputType
    _sum?: SimulationSumAggregateInputType
    _min?: SimulationMinAggregateInputType
    _max?: SimulationMaxAggregateInputType
  }

  export type SimulationGroupByOutputType = {
    id: number
    name: string
    start_date: Date
    type: $Enums.SimulationType
    parentId: number | null
    userId: number
    _count: SimulationCountAggregateOutputType | null
    _avg: SimulationAvgAggregateOutputType | null
    _sum: SimulationSumAggregateOutputType | null
    _min: SimulationMinAggregateOutputType | null
    _max: SimulationMaxAggregateOutputType | null
  }

  type GetSimulationGroupByPayload<T extends SimulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SimulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SimulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SimulationGroupByOutputType[P]>
            : GetScalarType<T[P], SimulationGroupByOutputType[P]>
        }
      >
    >


  export type SimulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    start_date?: boolean
    type?: boolean
    parentId?: boolean
    userId?: boolean
    parent?: boolean | Simulation$parentArgs<ExtArgs>
    children?: boolean | Simulation$childrenArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    liquidAssets?: boolean | Simulation$liquidAssetsArgs<ExtArgs>
    properties?: boolean | Simulation$propertiesArgs<ExtArgs>
    transactions?: boolean | Simulation$transactionsArgs<ExtArgs>
    insurances?: boolean | Simulation$insurancesArgs<ExtArgs>
    PeriodicTransaction_Simulation?: boolean | Simulation$PeriodicTransaction_SimulationArgs<ExtArgs>
    _count?: boolean | SimulationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["simulation"]>

  export type SimulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    start_date?: boolean
    type?: boolean
    parentId?: boolean
    userId?: boolean
    parent?: boolean | Simulation$parentArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["simulation"]>

  export type SimulationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    start_date?: boolean
    type?: boolean
    parentId?: boolean
    userId?: boolean
    parent?: boolean | Simulation$parentArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["simulation"]>

  export type SimulationSelectScalar = {
    id?: boolean
    name?: boolean
    start_date?: boolean
    type?: boolean
    parentId?: boolean
    userId?: boolean
  }

  export type SimulationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "start_date" | "type" | "parentId" | "userId", ExtArgs["result"]["simulation"]>
  export type SimulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | Simulation$parentArgs<ExtArgs>
    children?: boolean | Simulation$childrenArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    liquidAssets?: boolean | Simulation$liquidAssetsArgs<ExtArgs>
    properties?: boolean | Simulation$propertiesArgs<ExtArgs>
    transactions?: boolean | Simulation$transactionsArgs<ExtArgs>
    insurances?: boolean | Simulation$insurancesArgs<ExtArgs>
    PeriodicTransaction_Simulation?: boolean | Simulation$PeriodicTransaction_SimulationArgs<ExtArgs>
    _count?: boolean | SimulationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SimulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | Simulation$parentArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SimulationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | Simulation$parentArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SimulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Simulation"
    objects: {
      parent: Prisma.$SimulationPayload<ExtArgs> | null
      children: Prisma.$SimulationPayload<ExtArgs>[]
      user: Prisma.$UserPayload<ExtArgs>
      liquidAssets: Prisma.$LiquidAsset_SimulationPayload<ExtArgs>[]
      properties: Prisma.$Property_SimulationPayload<ExtArgs>[]
      transactions: Prisma.$Transaction_SimulationPayload<ExtArgs>[]
      insurances: Prisma.$Insurance_SimulationPayload<ExtArgs>[]
      PeriodicTransaction_Simulation: Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      start_date: Date
      type: $Enums.SimulationType
      parentId: number | null
      userId: number
    }, ExtArgs["result"]["simulation"]>
    composites: {}
  }

  type SimulationGetPayload<S extends boolean | null | undefined | SimulationDefaultArgs> = $Result.GetResult<Prisma.$SimulationPayload, S>

  type SimulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SimulationCountAggregateInputType | true
    }

  export interface SimulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Simulation'], meta: { name: 'Simulation' } }
    /**
     * Find zero or one Simulation that matches the filter.
     * @param {SimulationFindUniqueArgs} args - Arguments to find a Simulation
     * @example
     * // Get one Simulation
     * const simulation = await prisma.simulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SimulationFindUniqueArgs>(args: SelectSubset<T, SimulationFindUniqueArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Simulation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SimulationFindUniqueOrThrowArgs} args - Arguments to find a Simulation
     * @example
     * // Get one Simulation
     * const simulation = await prisma.simulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SimulationFindUniqueOrThrowArgs>(args: SelectSubset<T, SimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Simulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationFindFirstArgs} args - Arguments to find a Simulation
     * @example
     * // Get one Simulation
     * const simulation = await prisma.simulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SimulationFindFirstArgs>(args?: SelectSubset<T, SimulationFindFirstArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Simulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationFindFirstOrThrowArgs} args - Arguments to find a Simulation
     * @example
     * // Get one Simulation
     * const simulation = await prisma.simulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SimulationFindFirstOrThrowArgs>(args?: SelectSubset<T, SimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Simulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Simulations
     * const simulations = await prisma.simulation.findMany()
     * 
     * // Get first 10 Simulations
     * const simulations = await prisma.simulation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const simulationWithIdOnly = await prisma.simulation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SimulationFindManyArgs>(args?: SelectSubset<T, SimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Simulation.
     * @param {SimulationCreateArgs} args - Arguments to create a Simulation.
     * @example
     * // Create one Simulation
     * const Simulation = await prisma.simulation.create({
     *   data: {
     *     // ... data to create a Simulation
     *   }
     * })
     * 
     */
    create<T extends SimulationCreateArgs>(args: SelectSubset<T, SimulationCreateArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Simulations.
     * @param {SimulationCreateManyArgs} args - Arguments to create many Simulations.
     * @example
     * // Create many Simulations
     * const simulation = await prisma.simulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SimulationCreateManyArgs>(args?: SelectSubset<T, SimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Simulations and returns the data saved in the database.
     * @param {SimulationCreateManyAndReturnArgs} args - Arguments to create many Simulations.
     * @example
     * // Create many Simulations
     * const simulation = await prisma.simulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Simulations and only return the `id`
     * const simulationWithIdOnly = await prisma.simulation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SimulationCreateManyAndReturnArgs>(args?: SelectSubset<T, SimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Simulation.
     * @param {SimulationDeleteArgs} args - Arguments to delete one Simulation.
     * @example
     * // Delete one Simulation
     * const Simulation = await prisma.simulation.delete({
     *   where: {
     *     // ... filter to delete one Simulation
     *   }
     * })
     * 
     */
    delete<T extends SimulationDeleteArgs>(args: SelectSubset<T, SimulationDeleteArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Simulation.
     * @param {SimulationUpdateArgs} args - Arguments to update one Simulation.
     * @example
     * // Update one Simulation
     * const simulation = await prisma.simulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SimulationUpdateArgs>(args: SelectSubset<T, SimulationUpdateArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Simulations.
     * @param {SimulationDeleteManyArgs} args - Arguments to filter Simulations to delete.
     * @example
     * // Delete a few Simulations
     * const { count } = await prisma.simulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SimulationDeleteManyArgs>(args?: SelectSubset<T, SimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Simulations
     * const simulation = await prisma.simulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SimulationUpdateManyArgs>(args: SelectSubset<T, SimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Simulations and returns the data updated in the database.
     * @param {SimulationUpdateManyAndReturnArgs} args - Arguments to update many Simulations.
     * @example
     * // Update many Simulations
     * const simulation = await prisma.simulation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Simulations and only return the `id`
     * const simulationWithIdOnly = await prisma.simulation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SimulationUpdateManyAndReturnArgs>(args: SelectSubset<T, SimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Simulation.
     * @param {SimulationUpsertArgs} args - Arguments to update or create a Simulation.
     * @example
     * // Update or create a Simulation
     * const simulation = await prisma.simulation.upsert({
     *   create: {
     *     // ... data to create a Simulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Simulation we want to update
     *   }
     * })
     */
    upsert<T extends SimulationUpsertArgs>(args: SelectSubset<T, SimulationUpsertArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationCountArgs} args - Arguments to filter Simulations to count.
     * @example
     * // Count the number of Simulations
     * const count = await prisma.simulation.count({
     *   where: {
     *     // ... the filter for the Simulations we want to count
     *   }
     * })
    **/
    count<T extends SimulationCountArgs>(
      args?: Subset<T, SimulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SimulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SimulationAggregateArgs>(args: Subset<T, SimulationAggregateArgs>): Prisma.PrismaPromise<GetSimulationAggregateType<T>>

    /**
     * Group by Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SimulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SimulationGroupByArgs['orderBy'] }
        : { orderBy?: SimulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Simulation model
   */
  readonly fields: SimulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Simulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SimulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parent<T extends Simulation$parentArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$parentArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    children<T extends Simulation$childrenArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    liquidAssets<T extends Simulation$liquidAssetsArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$liquidAssetsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    properties<T extends Simulation$propertiesArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$propertiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactions<T extends Simulation$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    insurances<T extends Simulation$insurancesArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$insurancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    PeriodicTransaction_Simulation<T extends Simulation$PeriodicTransaction_SimulationArgs<ExtArgs> = {}>(args?: Subset<T, Simulation$PeriodicTransaction_SimulationArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Simulation model
   */
  interface SimulationFieldRefs {
    readonly id: FieldRef<"Simulation", 'Int'>
    readonly name: FieldRef<"Simulation", 'String'>
    readonly start_date: FieldRef<"Simulation", 'DateTime'>
    readonly type: FieldRef<"Simulation", 'SimulationType'>
    readonly parentId: FieldRef<"Simulation", 'Int'>
    readonly userId: FieldRef<"Simulation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Simulation findUnique
   */
  export type SimulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Simulation to fetch.
     */
    where: SimulationWhereUniqueInput
  }

  /**
   * Simulation findUniqueOrThrow
   */
  export type SimulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Simulation to fetch.
     */
    where: SimulationWhereUniqueInput
  }

  /**
   * Simulation findFirst
   */
  export type SimulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Simulation to fetch.
     */
    where?: SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Simulations to fetch.
     */
    orderBy?: SimulationOrderByWithRelationInput | SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Simulations.
     */
    cursor?: SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Simulations.
     */
    distinct?: SimulationScalarFieldEnum | SimulationScalarFieldEnum[]
  }

  /**
   * Simulation findFirstOrThrow
   */
  export type SimulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Simulation to fetch.
     */
    where?: SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Simulations to fetch.
     */
    orderBy?: SimulationOrderByWithRelationInput | SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Simulations.
     */
    cursor?: SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Simulations.
     */
    distinct?: SimulationScalarFieldEnum | SimulationScalarFieldEnum[]
  }

  /**
   * Simulation findMany
   */
  export type SimulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Simulations to fetch.
     */
    where?: SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Simulations to fetch.
     */
    orderBy?: SimulationOrderByWithRelationInput | SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Simulations.
     */
    cursor?: SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Simulations.
     */
    skip?: number
    distinct?: SimulationScalarFieldEnum | SimulationScalarFieldEnum[]
  }

  /**
   * Simulation create
   */
  export type SimulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * The data needed to create a Simulation.
     */
    data: XOR<SimulationCreateInput, SimulationUncheckedCreateInput>
  }

  /**
   * Simulation createMany
   */
  export type SimulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Simulations.
     */
    data: SimulationCreateManyInput | SimulationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Simulation createManyAndReturn
   */
  export type SimulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * The data used to create many Simulations.
     */
    data: SimulationCreateManyInput | SimulationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Simulation update
   */
  export type SimulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * The data needed to update a Simulation.
     */
    data: XOR<SimulationUpdateInput, SimulationUncheckedUpdateInput>
    /**
     * Choose, which Simulation to update.
     */
    where: SimulationWhereUniqueInput
  }

  /**
   * Simulation updateMany
   */
  export type SimulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Simulations.
     */
    data: XOR<SimulationUpdateManyMutationInput, SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Simulations to update
     */
    where?: SimulationWhereInput
    /**
     * Limit how many Simulations to update.
     */
    limit?: number
  }

  /**
   * Simulation updateManyAndReturn
   */
  export type SimulationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * The data used to update Simulations.
     */
    data: XOR<SimulationUpdateManyMutationInput, SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Simulations to update
     */
    where?: SimulationWhereInput
    /**
     * Limit how many Simulations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Simulation upsert
   */
  export type SimulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * The filter to search for the Simulation to update in case it exists.
     */
    where: SimulationWhereUniqueInput
    /**
     * In case the Simulation found by the `where` argument doesn't exist, create a new Simulation with this data.
     */
    create: XOR<SimulationCreateInput, SimulationUncheckedCreateInput>
    /**
     * In case the Simulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SimulationUpdateInput, SimulationUncheckedUpdateInput>
  }

  /**
   * Simulation delete
   */
  export type SimulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    /**
     * Filter which Simulation to delete.
     */
    where: SimulationWhereUniqueInput
  }

  /**
   * Simulation deleteMany
   */
  export type SimulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Simulations to delete
     */
    where?: SimulationWhereInput
    /**
     * Limit how many Simulations to delete.
     */
    limit?: number
  }

  /**
   * Simulation.parent
   */
  export type Simulation$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    where?: SimulationWhereInput
  }

  /**
   * Simulation.children
   */
  export type Simulation$childrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
    where?: SimulationWhereInput
    orderBy?: SimulationOrderByWithRelationInput | SimulationOrderByWithRelationInput[]
    cursor?: SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SimulationScalarFieldEnum | SimulationScalarFieldEnum[]
  }

  /**
   * Simulation.liquidAssets
   */
  export type Simulation$liquidAssetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    where?: LiquidAsset_SimulationWhereInput
    orderBy?: LiquidAsset_SimulationOrderByWithRelationInput | LiquidAsset_SimulationOrderByWithRelationInput[]
    cursor?: LiquidAsset_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LiquidAsset_SimulationScalarFieldEnum | LiquidAsset_SimulationScalarFieldEnum[]
  }

  /**
   * Simulation.properties
   */
  export type Simulation$propertiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    where?: Property_SimulationWhereInput
    orderBy?: Property_SimulationOrderByWithRelationInput | Property_SimulationOrderByWithRelationInput[]
    cursor?: Property_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Property_SimulationScalarFieldEnum | Property_SimulationScalarFieldEnum[]
  }

  /**
   * Simulation.transactions
   */
  export type Simulation$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    where?: Transaction_SimulationWhereInput
    orderBy?: Transaction_SimulationOrderByWithRelationInput | Transaction_SimulationOrderByWithRelationInput[]
    cursor?: Transaction_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Transaction_SimulationScalarFieldEnum | Transaction_SimulationScalarFieldEnum[]
  }

  /**
   * Simulation.insurances
   */
  export type Simulation$insurancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    where?: Insurance_SimulationWhereInput
    orderBy?: Insurance_SimulationOrderByWithRelationInput | Insurance_SimulationOrderByWithRelationInput[]
    cursor?: Insurance_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Insurance_SimulationScalarFieldEnum | Insurance_SimulationScalarFieldEnum[]
  }

  /**
   * Simulation.PeriodicTransaction_Simulation
   */
  export type Simulation$PeriodicTransaction_SimulationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    where?: PeriodicTransaction_SimulationWhereInput
    orderBy?: PeriodicTransaction_SimulationOrderByWithRelationInput | PeriodicTransaction_SimulationOrderByWithRelationInput[]
    cursor?: PeriodicTransaction_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PeriodicTransaction_SimulationScalarFieldEnum | PeriodicTransaction_SimulationScalarFieldEnum[]
  }

  /**
   * Simulation without action
   */
  export type SimulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Simulation
     */
    select?: SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Simulation
     */
    omit?: SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SimulationInclude<ExtArgs> | null
  }


  /**
   * Model LiquidAsset
   */

  export type AggregateLiquidAsset = {
    _count: LiquidAssetCountAggregateOutputType | null
    _avg: LiquidAssetAvgAggregateOutputType | null
    _sum: LiquidAssetSumAggregateOutputType | null
    _min: LiquidAssetMinAggregateOutputType | null
    _max: LiquidAssetMaxAggregateOutputType | null
  }

  export type LiquidAssetAvgAggregateOutputType = {
    id: number | null
    value: Decimal | null
  }

  export type LiquidAssetSumAggregateOutputType = {
    id: number | null
    value: Decimal | null
  }

  export type LiquidAssetMinAggregateOutputType = {
    id: number | null
    name: string | null
    value: Decimal | null
    date: Date | null
  }

  export type LiquidAssetMaxAggregateOutputType = {
    id: number | null
    name: string | null
    value: Decimal | null
    date: Date | null
  }

  export type LiquidAssetCountAggregateOutputType = {
    id: number
    name: number
    value: number
    date: number
    _all: number
  }


  export type LiquidAssetAvgAggregateInputType = {
    id?: true
    value?: true
  }

  export type LiquidAssetSumAggregateInputType = {
    id?: true
    value?: true
  }

  export type LiquidAssetMinAggregateInputType = {
    id?: true
    name?: true
    value?: true
    date?: true
  }

  export type LiquidAssetMaxAggregateInputType = {
    id?: true
    name?: true
    value?: true
    date?: true
  }

  export type LiquidAssetCountAggregateInputType = {
    id?: true
    name?: true
    value?: true
    date?: true
    _all?: true
  }

  export type LiquidAssetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LiquidAsset to aggregate.
     */
    where?: LiquidAssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAssets to fetch.
     */
    orderBy?: LiquidAssetOrderByWithRelationInput | LiquidAssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LiquidAssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAssets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAssets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LiquidAssets
    **/
    _count?: true | LiquidAssetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LiquidAssetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LiquidAssetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LiquidAssetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LiquidAssetMaxAggregateInputType
  }

  export type GetLiquidAssetAggregateType<T extends LiquidAssetAggregateArgs> = {
        [P in keyof T & keyof AggregateLiquidAsset]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLiquidAsset[P]>
      : GetScalarType<T[P], AggregateLiquidAsset[P]>
  }




  export type LiquidAssetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LiquidAssetWhereInput
    orderBy?: LiquidAssetOrderByWithAggregationInput | LiquidAssetOrderByWithAggregationInput[]
    by: LiquidAssetScalarFieldEnum[] | LiquidAssetScalarFieldEnum
    having?: LiquidAssetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LiquidAssetCountAggregateInputType | true
    _avg?: LiquidAssetAvgAggregateInputType
    _sum?: LiquidAssetSumAggregateInputType
    _min?: LiquidAssetMinAggregateInputType
    _max?: LiquidAssetMaxAggregateInputType
  }

  export type LiquidAssetGroupByOutputType = {
    id: number
    name: string
    value: Decimal
    date: Date
    _count: LiquidAssetCountAggregateOutputType | null
    _avg: LiquidAssetAvgAggregateOutputType | null
    _sum: LiquidAssetSumAggregateOutputType | null
    _min: LiquidAssetMinAggregateOutputType | null
    _max: LiquidAssetMaxAggregateOutputType | null
  }

  type GetLiquidAssetGroupByPayload<T extends LiquidAssetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LiquidAssetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LiquidAssetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LiquidAssetGroupByOutputType[P]>
            : GetScalarType<T[P], LiquidAssetGroupByOutputType[P]>
        }
      >
    >


  export type LiquidAssetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
    simulations?: boolean | LiquidAsset$simulationsArgs<ExtArgs>
    _count?: boolean | LiquidAssetCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["liquidAsset"]>

  export type LiquidAssetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
  }, ExtArgs["result"]["liquidAsset"]>

  export type LiquidAssetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
  }, ExtArgs["result"]["liquidAsset"]>

  export type LiquidAssetSelectScalar = {
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
  }

  export type LiquidAssetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "value" | "date", ExtArgs["result"]["liquidAsset"]>
  export type LiquidAssetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | LiquidAsset$simulationsArgs<ExtArgs>
    _count?: boolean | LiquidAssetCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type LiquidAssetIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type LiquidAssetIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $LiquidAssetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LiquidAsset"
    objects: {
      simulations: Prisma.$LiquidAsset_SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      value: Prisma.Decimal
      date: Date
    }, ExtArgs["result"]["liquidAsset"]>
    composites: {}
  }

  type LiquidAssetGetPayload<S extends boolean | null | undefined | LiquidAssetDefaultArgs> = $Result.GetResult<Prisma.$LiquidAssetPayload, S>

  type LiquidAssetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LiquidAssetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LiquidAssetCountAggregateInputType | true
    }

  export interface LiquidAssetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LiquidAsset'], meta: { name: 'LiquidAsset' } }
    /**
     * Find zero or one LiquidAsset that matches the filter.
     * @param {LiquidAssetFindUniqueArgs} args - Arguments to find a LiquidAsset
     * @example
     * // Get one LiquidAsset
     * const liquidAsset = await prisma.liquidAsset.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LiquidAssetFindUniqueArgs>(args: SelectSubset<T, LiquidAssetFindUniqueArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LiquidAsset that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LiquidAssetFindUniqueOrThrowArgs} args - Arguments to find a LiquidAsset
     * @example
     * // Get one LiquidAsset
     * const liquidAsset = await prisma.liquidAsset.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LiquidAssetFindUniqueOrThrowArgs>(args: SelectSubset<T, LiquidAssetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LiquidAsset that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetFindFirstArgs} args - Arguments to find a LiquidAsset
     * @example
     * // Get one LiquidAsset
     * const liquidAsset = await prisma.liquidAsset.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LiquidAssetFindFirstArgs>(args?: SelectSubset<T, LiquidAssetFindFirstArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LiquidAsset that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetFindFirstOrThrowArgs} args - Arguments to find a LiquidAsset
     * @example
     * // Get one LiquidAsset
     * const liquidAsset = await prisma.liquidAsset.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LiquidAssetFindFirstOrThrowArgs>(args?: SelectSubset<T, LiquidAssetFindFirstOrThrowArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LiquidAssets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LiquidAssets
     * const liquidAssets = await prisma.liquidAsset.findMany()
     * 
     * // Get first 10 LiquidAssets
     * const liquidAssets = await prisma.liquidAsset.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const liquidAssetWithIdOnly = await prisma.liquidAsset.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LiquidAssetFindManyArgs>(args?: SelectSubset<T, LiquidAssetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LiquidAsset.
     * @param {LiquidAssetCreateArgs} args - Arguments to create a LiquidAsset.
     * @example
     * // Create one LiquidAsset
     * const LiquidAsset = await prisma.liquidAsset.create({
     *   data: {
     *     // ... data to create a LiquidAsset
     *   }
     * })
     * 
     */
    create<T extends LiquidAssetCreateArgs>(args: SelectSubset<T, LiquidAssetCreateArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LiquidAssets.
     * @param {LiquidAssetCreateManyArgs} args - Arguments to create many LiquidAssets.
     * @example
     * // Create many LiquidAssets
     * const liquidAsset = await prisma.liquidAsset.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LiquidAssetCreateManyArgs>(args?: SelectSubset<T, LiquidAssetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LiquidAssets and returns the data saved in the database.
     * @param {LiquidAssetCreateManyAndReturnArgs} args - Arguments to create many LiquidAssets.
     * @example
     * // Create many LiquidAssets
     * const liquidAsset = await prisma.liquidAsset.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LiquidAssets and only return the `id`
     * const liquidAssetWithIdOnly = await prisma.liquidAsset.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LiquidAssetCreateManyAndReturnArgs>(args?: SelectSubset<T, LiquidAssetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LiquidAsset.
     * @param {LiquidAssetDeleteArgs} args - Arguments to delete one LiquidAsset.
     * @example
     * // Delete one LiquidAsset
     * const LiquidAsset = await prisma.liquidAsset.delete({
     *   where: {
     *     // ... filter to delete one LiquidAsset
     *   }
     * })
     * 
     */
    delete<T extends LiquidAssetDeleteArgs>(args: SelectSubset<T, LiquidAssetDeleteArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LiquidAsset.
     * @param {LiquidAssetUpdateArgs} args - Arguments to update one LiquidAsset.
     * @example
     * // Update one LiquidAsset
     * const liquidAsset = await prisma.liquidAsset.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LiquidAssetUpdateArgs>(args: SelectSubset<T, LiquidAssetUpdateArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LiquidAssets.
     * @param {LiquidAssetDeleteManyArgs} args - Arguments to filter LiquidAssets to delete.
     * @example
     * // Delete a few LiquidAssets
     * const { count } = await prisma.liquidAsset.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LiquidAssetDeleteManyArgs>(args?: SelectSubset<T, LiquidAssetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LiquidAssets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LiquidAssets
     * const liquidAsset = await prisma.liquidAsset.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LiquidAssetUpdateManyArgs>(args: SelectSubset<T, LiquidAssetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LiquidAssets and returns the data updated in the database.
     * @param {LiquidAssetUpdateManyAndReturnArgs} args - Arguments to update many LiquidAssets.
     * @example
     * // Update many LiquidAssets
     * const liquidAsset = await prisma.liquidAsset.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LiquidAssets and only return the `id`
     * const liquidAssetWithIdOnly = await prisma.liquidAsset.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LiquidAssetUpdateManyAndReturnArgs>(args: SelectSubset<T, LiquidAssetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LiquidAsset.
     * @param {LiquidAssetUpsertArgs} args - Arguments to update or create a LiquidAsset.
     * @example
     * // Update or create a LiquidAsset
     * const liquidAsset = await prisma.liquidAsset.upsert({
     *   create: {
     *     // ... data to create a LiquidAsset
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LiquidAsset we want to update
     *   }
     * })
     */
    upsert<T extends LiquidAssetUpsertArgs>(args: SelectSubset<T, LiquidAssetUpsertArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LiquidAssets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetCountArgs} args - Arguments to filter LiquidAssets to count.
     * @example
     * // Count the number of LiquidAssets
     * const count = await prisma.liquidAsset.count({
     *   where: {
     *     // ... the filter for the LiquidAssets we want to count
     *   }
     * })
    **/
    count<T extends LiquidAssetCountArgs>(
      args?: Subset<T, LiquidAssetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LiquidAssetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LiquidAsset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LiquidAssetAggregateArgs>(args: Subset<T, LiquidAssetAggregateArgs>): Prisma.PrismaPromise<GetLiquidAssetAggregateType<T>>

    /**
     * Group by LiquidAsset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAssetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LiquidAssetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LiquidAssetGroupByArgs['orderBy'] }
        : { orderBy?: LiquidAssetGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LiquidAssetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLiquidAssetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LiquidAsset model
   */
  readonly fields: LiquidAssetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LiquidAsset.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LiquidAssetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulations<T extends LiquidAsset$simulationsArgs<ExtArgs> = {}>(args?: Subset<T, LiquidAsset$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LiquidAsset model
   */
  interface LiquidAssetFieldRefs {
    readonly id: FieldRef<"LiquidAsset", 'Int'>
    readonly name: FieldRef<"LiquidAsset", 'String'>
    readonly value: FieldRef<"LiquidAsset", 'Decimal'>
    readonly date: FieldRef<"LiquidAsset", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LiquidAsset findUnique
   */
  export type LiquidAssetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset to fetch.
     */
    where: LiquidAssetWhereUniqueInput
  }

  /**
   * LiquidAsset findUniqueOrThrow
   */
  export type LiquidAssetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset to fetch.
     */
    where: LiquidAssetWhereUniqueInput
  }

  /**
   * LiquidAsset findFirst
   */
  export type LiquidAssetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset to fetch.
     */
    where?: LiquidAssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAssets to fetch.
     */
    orderBy?: LiquidAssetOrderByWithRelationInput | LiquidAssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LiquidAssets.
     */
    cursor?: LiquidAssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAssets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAssets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LiquidAssets.
     */
    distinct?: LiquidAssetScalarFieldEnum | LiquidAssetScalarFieldEnum[]
  }

  /**
   * LiquidAsset findFirstOrThrow
   */
  export type LiquidAssetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset to fetch.
     */
    where?: LiquidAssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAssets to fetch.
     */
    orderBy?: LiquidAssetOrderByWithRelationInput | LiquidAssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LiquidAssets.
     */
    cursor?: LiquidAssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAssets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAssets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LiquidAssets.
     */
    distinct?: LiquidAssetScalarFieldEnum | LiquidAssetScalarFieldEnum[]
  }

  /**
   * LiquidAsset findMany
   */
  export type LiquidAssetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAssets to fetch.
     */
    where?: LiquidAssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAssets to fetch.
     */
    orderBy?: LiquidAssetOrderByWithRelationInput | LiquidAssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LiquidAssets.
     */
    cursor?: LiquidAssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAssets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAssets.
     */
    skip?: number
    distinct?: LiquidAssetScalarFieldEnum | LiquidAssetScalarFieldEnum[]
  }

  /**
   * LiquidAsset create
   */
  export type LiquidAssetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * The data needed to create a LiquidAsset.
     */
    data: XOR<LiquidAssetCreateInput, LiquidAssetUncheckedCreateInput>
  }

  /**
   * LiquidAsset createMany
   */
  export type LiquidAssetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LiquidAssets.
     */
    data: LiquidAssetCreateManyInput | LiquidAssetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LiquidAsset createManyAndReturn
   */
  export type LiquidAssetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * The data used to create many LiquidAssets.
     */
    data: LiquidAssetCreateManyInput | LiquidAssetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LiquidAsset update
   */
  export type LiquidAssetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * The data needed to update a LiquidAsset.
     */
    data: XOR<LiquidAssetUpdateInput, LiquidAssetUncheckedUpdateInput>
    /**
     * Choose, which LiquidAsset to update.
     */
    where: LiquidAssetWhereUniqueInput
  }

  /**
   * LiquidAsset updateMany
   */
  export type LiquidAssetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LiquidAssets.
     */
    data: XOR<LiquidAssetUpdateManyMutationInput, LiquidAssetUncheckedUpdateManyInput>
    /**
     * Filter which LiquidAssets to update
     */
    where?: LiquidAssetWhereInput
    /**
     * Limit how many LiquidAssets to update.
     */
    limit?: number
  }

  /**
   * LiquidAsset updateManyAndReturn
   */
  export type LiquidAssetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * The data used to update LiquidAssets.
     */
    data: XOR<LiquidAssetUpdateManyMutationInput, LiquidAssetUncheckedUpdateManyInput>
    /**
     * Filter which LiquidAssets to update
     */
    where?: LiquidAssetWhereInput
    /**
     * Limit how many LiquidAssets to update.
     */
    limit?: number
  }

  /**
   * LiquidAsset upsert
   */
  export type LiquidAssetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * The filter to search for the LiquidAsset to update in case it exists.
     */
    where: LiquidAssetWhereUniqueInput
    /**
     * In case the LiquidAsset found by the `where` argument doesn't exist, create a new LiquidAsset with this data.
     */
    create: XOR<LiquidAssetCreateInput, LiquidAssetUncheckedCreateInput>
    /**
     * In case the LiquidAsset was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LiquidAssetUpdateInput, LiquidAssetUncheckedUpdateInput>
  }

  /**
   * LiquidAsset delete
   */
  export type LiquidAssetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
    /**
     * Filter which LiquidAsset to delete.
     */
    where: LiquidAssetWhereUniqueInput
  }

  /**
   * LiquidAsset deleteMany
   */
  export type LiquidAssetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LiquidAssets to delete
     */
    where?: LiquidAssetWhereInput
    /**
     * Limit how many LiquidAssets to delete.
     */
    limit?: number
  }

  /**
   * LiquidAsset.simulations
   */
  export type LiquidAsset$simulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    where?: LiquidAsset_SimulationWhereInput
    orderBy?: LiquidAsset_SimulationOrderByWithRelationInput | LiquidAsset_SimulationOrderByWithRelationInput[]
    cursor?: LiquidAsset_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LiquidAsset_SimulationScalarFieldEnum | LiquidAsset_SimulationScalarFieldEnum[]
  }

  /**
   * LiquidAsset without action
   */
  export type LiquidAssetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset
     */
    select?: LiquidAssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset
     */
    omit?: LiquidAssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAssetInclude<ExtArgs> | null
  }


  /**
   * Model Property
   */

  export type AggregateProperty = {
    _count: PropertyCountAggregateOutputType | null
    _avg: PropertyAvgAggregateOutputType | null
    _sum: PropertySumAggregateOutputType | null
    _min: PropertyMinAggregateOutputType | null
    _max: PropertyMaxAggregateOutputType | null
  }

  export type PropertyAvgAggregateOutputType = {
    id: number | null
    value: Decimal | null
    financingId: number | null
  }

  export type PropertySumAggregateOutputType = {
    id: number | null
    value: Decimal | null
    financingId: number | null
  }

  export type PropertyMinAggregateOutputType = {
    id: number | null
    name: string | null
    value: Decimal | null
    date: Date | null
    financingId: number | null
  }

  export type PropertyMaxAggregateOutputType = {
    id: number | null
    name: string | null
    value: Decimal | null
    date: Date | null
    financingId: number | null
  }

  export type PropertyCountAggregateOutputType = {
    id: number
    name: number
    value: number
    date: number
    financingId: number
    _all: number
  }


  export type PropertyAvgAggregateInputType = {
    id?: true
    value?: true
    financingId?: true
  }

  export type PropertySumAggregateInputType = {
    id?: true
    value?: true
    financingId?: true
  }

  export type PropertyMinAggregateInputType = {
    id?: true
    name?: true
    value?: true
    date?: true
    financingId?: true
  }

  export type PropertyMaxAggregateInputType = {
    id?: true
    name?: true
    value?: true
    date?: true
    financingId?: true
  }

  export type PropertyCountAggregateInputType = {
    id?: true
    name?: true
    value?: true
    date?: true
    financingId?: true
    _all?: true
  }

  export type PropertyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Property to aggregate.
     */
    where?: PropertyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Properties to fetch.
     */
    orderBy?: PropertyOrderByWithRelationInput | PropertyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PropertyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Properties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Properties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Properties
    **/
    _count?: true | PropertyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PropertyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PropertySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PropertyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PropertyMaxAggregateInputType
  }

  export type GetPropertyAggregateType<T extends PropertyAggregateArgs> = {
        [P in keyof T & keyof AggregateProperty]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProperty[P]>
      : GetScalarType<T[P], AggregateProperty[P]>
  }




  export type PropertyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PropertyWhereInput
    orderBy?: PropertyOrderByWithAggregationInput | PropertyOrderByWithAggregationInput[]
    by: PropertyScalarFieldEnum[] | PropertyScalarFieldEnum
    having?: PropertyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PropertyCountAggregateInputType | true
    _avg?: PropertyAvgAggregateInputType
    _sum?: PropertySumAggregateInputType
    _min?: PropertyMinAggregateInputType
    _max?: PropertyMaxAggregateInputType
  }

  export type PropertyGroupByOutputType = {
    id: number
    name: string
    value: Decimal
    date: Date
    financingId: number | null
    _count: PropertyCountAggregateOutputType | null
    _avg: PropertyAvgAggregateOutputType | null
    _sum: PropertySumAggregateOutputType | null
    _min: PropertyMinAggregateOutputType | null
    _max: PropertyMaxAggregateOutputType | null
  }

  type GetPropertyGroupByPayload<T extends PropertyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PropertyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PropertyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PropertyGroupByOutputType[P]>
            : GetScalarType<T[P], PropertyGroupByOutputType[P]>
        }
      >
    >


  export type PropertySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
    financingId?: boolean
    financing?: boolean | Property$financingArgs<ExtArgs>
    simulations?: boolean | Property$simulationsArgs<ExtArgs>
    _count?: boolean | PropertyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["property"]>

  export type PropertySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
    financingId?: boolean
    financing?: boolean | Property$financingArgs<ExtArgs>
  }, ExtArgs["result"]["property"]>

  export type PropertySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
    financingId?: boolean
    financing?: boolean | Property$financingArgs<ExtArgs>
  }, ExtArgs["result"]["property"]>

  export type PropertySelectScalar = {
    id?: boolean
    name?: boolean
    value?: boolean
    date?: boolean
    financingId?: boolean
  }

  export type PropertyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "value" | "date" | "financingId", ExtArgs["result"]["property"]>
  export type PropertyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    financing?: boolean | Property$financingArgs<ExtArgs>
    simulations?: boolean | Property$simulationsArgs<ExtArgs>
    _count?: boolean | PropertyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PropertyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    financing?: boolean | Property$financingArgs<ExtArgs>
  }
  export type PropertyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    financing?: boolean | Property$financingArgs<ExtArgs>
  }

  export type $PropertyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Property"
    objects: {
      financing: Prisma.$PropertyFinancingPayload<ExtArgs> | null
      simulations: Prisma.$Property_SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      value: Prisma.Decimal
      date: Date
      financingId: number | null
    }, ExtArgs["result"]["property"]>
    composites: {}
  }

  type PropertyGetPayload<S extends boolean | null | undefined | PropertyDefaultArgs> = $Result.GetResult<Prisma.$PropertyPayload, S>

  type PropertyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PropertyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PropertyCountAggregateInputType | true
    }

  export interface PropertyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Property'], meta: { name: 'Property' } }
    /**
     * Find zero or one Property that matches the filter.
     * @param {PropertyFindUniqueArgs} args - Arguments to find a Property
     * @example
     * // Get one Property
     * const property = await prisma.property.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PropertyFindUniqueArgs>(args: SelectSubset<T, PropertyFindUniqueArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Property that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PropertyFindUniqueOrThrowArgs} args - Arguments to find a Property
     * @example
     * // Get one Property
     * const property = await prisma.property.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PropertyFindUniqueOrThrowArgs>(args: SelectSubset<T, PropertyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Property that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFindFirstArgs} args - Arguments to find a Property
     * @example
     * // Get one Property
     * const property = await prisma.property.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PropertyFindFirstArgs>(args?: SelectSubset<T, PropertyFindFirstArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Property that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFindFirstOrThrowArgs} args - Arguments to find a Property
     * @example
     * // Get one Property
     * const property = await prisma.property.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PropertyFindFirstOrThrowArgs>(args?: SelectSubset<T, PropertyFindFirstOrThrowArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Properties that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Properties
     * const properties = await prisma.property.findMany()
     * 
     * // Get first 10 Properties
     * const properties = await prisma.property.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const propertyWithIdOnly = await prisma.property.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PropertyFindManyArgs>(args?: SelectSubset<T, PropertyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Property.
     * @param {PropertyCreateArgs} args - Arguments to create a Property.
     * @example
     * // Create one Property
     * const Property = await prisma.property.create({
     *   data: {
     *     // ... data to create a Property
     *   }
     * })
     * 
     */
    create<T extends PropertyCreateArgs>(args: SelectSubset<T, PropertyCreateArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Properties.
     * @param {PropertyCreateManyArgs} args - Arguments to create many Properties.
     * @example
     * // Create many Properties
     * const property = await prisma.property.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PropertyCreateManyArgs>(args?: SelectSubset<T, PropertyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Properties and returns the data saved in the database.
     * @param {PropertyCreateManyAndReturnArgs} args - Arguments to create many Properties.
     * @example
     * // Create many Properties
     * const property = await prisma.property.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Properties and only return the `id`
     * const propertyWithIdOnly = await prisma.property.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PropertyCreateManyAndReturnArgs>(args?: SelectSubset<T, PropertyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Property.
     * @param {PropertyDeleteArgs} args - Arguments to delete one Property.
     * @example
     * // Delete one Property
     * const Property = await prisma.property.delete({
     *   where: {
     *     // ... filter to delete one Property
     *   }
     * })
     * 
     */
    delete<T extends PropertyDeleteArgs>(args: SelectSubset<T, PropertyDeleteArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Property.
     * @param {PropertyUpdateArgs} args - Arguments to update one Property.
     * @example
     * // Update one Property
     * const property = await prisma.property.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PropertyUpdateArgs>(args: SelectSubset<T, PropertyUpdateArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Properties.
     * @param {PropertyDeleteManyArgs} args - Arguments to filter Properties to delete.
     * @example
     * // Delete a few Properties
     * const { count } = await prisma.property.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PropertyDeleteManyArgs>(args?: SelectSubset<T, PropertyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Properties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Properties
     * const property = await prisma.property.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PropertyUpdateManyArgs>(args: SelectSubset<T, PropertyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Properties and returns the data updated in the database.
     * @param {PropertyUpdateManyAndReturnArgs} args - Arguments to update many Properties.
     * @example
     * // Update many Properties
     * const property = await prisma.property.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Properties and only return the `id`
     * const propertyWithIdOnly = await prisma.property.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PropertyUpdateManyAndReturnArgs>(args: SelectSubset<T, PropertyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Property.
     * @param {PropertyUpsertArgs} args - Arguments to update or create a Property.
     * @example
     * // Update or create a Property
     * const property = await prisma.property.upsert({
     *   create: {
     *     // ... data to create a Property
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Property we want to update
     *   }
     * })
     */
    upsert<T extends PropertyUpsertArgs>(args: SelectSubset<T, PropertyUpsertArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Properties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyCountArgs} args - Arguments to filter Properties to count.
     * @example
     * // Count the number of Properties
     * const count = await prisma.property.count({
     *   where: {
     *     // ... the filter for the Properties we want to count
     *   }
     * })
    **/
    count<T extends PropertyCountArgs>(
      args?: Subset<T, PropertyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PropertyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Property.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PropertyAggregateArgs>(args: Subset<T, PropertyAggregateArgs>): Prisma.PrismaPromise<GetPropertyAggregateType<T>>

    /**
     * Group by Property.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PropertyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PropertyGroupByArgs['orderBy'] }
        : { orderBy?: PropertyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PropertyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPropertyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Property model
   */
  readonly fields: PropertyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Property.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PropertyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    financing<T extends Property$financingArgs<ExtArgs> = {}>(args?: Subset<T, Property$financingArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    simulations<T extends Property$simulationsArgs<ExtArgs> = {}>(args?: Subset<T, Property$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Property model
   */
  interface PropertyFieldRefs {
    readonly id: FieldRef<"Property", 'Int'>
    readonly name: FieldRef<"Property", 'String'>
    readonly value: FieldRef<"Property", 'Decimal'>
    readonly date: FieldRef<"Property", 'DateTime'>
    readonly financingId: FieldRef<"Property", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Property findUnique
   */
  export type PropertyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * Filter, which Property to fetch.
     */
    where: PropertyWhereUniqueInput
  }

  /**
   * Property findUniqueOrThrow
   */
  export type PropertyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * Filter, which Property to fetch.
     */
    where: PropertyWhereUniqueInput
  }

  /**
   * Property findFirst
   */
  export type PropertyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * Filter, which Property to fetch.
     */
    where?: PropertyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Properties to fetch.
     */
    orderBy?: PropertyOrderByWithRelationInput | PropertyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Properties.
     */
    cursor?: PropertyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Properties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Properties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Properties.
     */
    distinct?: PropertyScalarFieldEnum | PropertyScalarFieldEnum[]
  }

  /**
   * Property findFirstOrThrow
   */
  export type PropertyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * Filter, which Property to fetch.
     */
    where?: PropertyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Properties to fetch.
     */
    orderBy?: PropertyOrderByWithRelationInput | PropertyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Properties.
     */
    cursor?: PropertyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Properties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Properties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Properties.
     */
    distinct?: PropertyScalarFieldEnum | PropertyScalarFieldEnum[]
  }

  /**
   * Property findMany
   */
  export type PropertyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * Filter, which Properties to fetch.
     */
    where?: PropertyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Properties to fetch.
     */
    orderBy?: PropertyOrderByWithRelationInput | PropertyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Properties.
     */
    cursor?: PropertyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Properties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Properties.
     */
    skip?: number
    distinct?: PropertyScalarFieldEnum | PropertyScalarFieldEnum[]
  }

  /**
   * Property create
   */
  export type PropertyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * The data needed to create a Property.
     */
    data: XOR<PropertyCreateInput, PropertyUncheckedCreateInput>
  }

  /**
   * Property createMany
   */
  export type PropertyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Properties.
     */
    data: PropertyCreateManyInput | PropertyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Property createManyAndReturn
   */
  export type PropertyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * The data used to create many Properties.
     */
    data: PropertyCreateManyInput | PropertyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Property update
   */
  export type PropertyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * The data needed to update a Property.
     */
    data: XOR<PropertyUpdateInput, PropertyUncheckedUpdateInput>
    /**
     * Choose, which Property to update.
     */
    where: PropertyWhereUniqueInput
  }

  /**
   * Property updateMany
   */
  export type PropertyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Properties.
     */
    data: XOR<PropertyUpdateManyMutationInput, PropertyUncheckedUpdateManyInput>
    /**
     * Filter which Properties to update
     */
    where?: PropertyWhereInput
    /**
     * Limit how many Properties to update.
     */
    limit?: number
  }

  /**
   * Property updateManyAndReturn
   */
  export type PropertyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * The data used to update Properties.
     */
    data: XOR<PropertyUpdateManyMutationInput, PropertyUncheckedUpdateManyInput>
    /**
     * Filter which Properties to update
     */
    where?: PropertyWhereInput
    /**
     * Limit how many Properties to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Property upsert
   */
  export type PropertyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * The filter to search for the Property to update in case it exists.
     */
    where: PropertyWhereUniqueInput
    /**
     * In case the Property found by the `where` argument doesn't exist, create a new Property with this data.
     */
    create: XOR<PropertyCreateInput, PropertyUncheckedCreateInput>
    /**
     * In case the Property was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PropertyUpdateInput, PropertyUncheckedUpdateInput>
  }

  /**
   * Property delete
   */
  export type PropertyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    /**
     * Filter which Property to delete.
     */
    where: PropertyWhereUniqueInput
  }

  /**
   * Property deleteMany
   */
  export type PropertyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Properties to delete
     */
    where?: PropertyWhereInput
    /**
     * Limit how many Properties to delete.
     */
    limit?: number
  }

  /**
   * Property.financing
   */
  export type Property$financingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    where?: PropertyFinancingWhereInput
  }

  /**
   * Property.simulations
   */
  export type Property$simulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    where?: Property_SimulationWhereInput
    orderBy?: Property_SimulationOrderByWithRelationInput | Property_SimulationOrderByWithRelationInput[]
    cursor?: Property_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Property_SimulationScalarFieldEnum | Property_SimulationScalarFieldEnum[]
  }

  /**
   * Property without action
   */
  export type PropertyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
  }


  /**
   * Model PropertyFinancing
   */

  export type AggregatePropertyFinancing = {
    _count: PropertyFinancingCountAggregateOutputType | null
    _avg: PropertyFinancingAvgAggregateOutputType | null
    _sum: PropertyFinancingSumAggregateOutputType | null
    _min: PropertyFinancingMinAggregateOutputType | null
    _max: PropertyFinancingMaxAggregateOutputType | null
  }

  export type PropertyFinancingAvgAggregateOutputType = {
    id: number | null
    totalValue: Decimal | null
    installments: number | null
    interest: Decimal | null
    downPayment: Decimal | null
  }

  export type PropertyFinancingSumAggregateOutputType = {
    id: number | null
    totalValue: Decimal | null
    installments: number | null
    interest: Decimal | null
    downPayment: Decimal | null
  }

  export type PropertyFinancingMinAggregateOutputType = {
    id: number | null
    totalValue: Decimal | null
    installments: number | null
    interest: Decimal | null
    downPayment: Decimal | null
  }

  export type PropertyFinancingMaxAggregateOutputType = {
    id: number | null
    totalValue: Decimal | null
    installments: number | null
    interest: Decimal | null
    downPayment: Decimal | null
  }

  export type PropertyFinancingCountAggregateOutputType = {
    id: number
    totalValue: number
    installments: number
    interest: number
    downPayment: number
    _all: number
  }


  export type PropertyFinancingAvgAggregateInputType = {
    id?: true
    totalValue?: true
    installments?: true
    interest?: true
    downPayment?: true
  }

  export type PropertyFinancingSumAggregateInputType = {
    id?: true
    totalValue?: true
    installments?: true
    interest?: true
    downPayment?: true
  }

  export type PropertyFinancingMinAggregateInputType = {
    id?: true
    totalValue?: true
    installments?: true
    interest?: true
    downPayment?: true
  }

  export type PropertyFinancingMaxAggregateInputType = {
    id?: true
    totalValue?: true
    installments?: true
    interest?: true
    downPayment?: true
  }

  export type PropertyFinancingCountAggregateInputType = {
    id?: true
    totalValue?: true
    installments?: true
    interest?: true
    downPayment?: true
    _all?: true
  }

  export type PropertyFinancingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PropertyFinancing to aggregate.
     */
    where?: PropertyFinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PropertyFinancings to fetch.
     */
    orderBy?: PropertyFinancingOrderByWithRelationInput | PropertyFinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PropertyFinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PropertyFinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PropertyFinancings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PropertyFinancings
    **/
    _count?: true | PropertyFinancingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PropertyFinancingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PropertyFinancingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PropertyFinancingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PropertyFinancingMaxAggregateInputType
  }

  export type GetPropertyFinancingAggregateType<T extends PropertyFinancingAggregateArgs> = {
        [P in keyof T & keyof AggregatePropertyFinancing]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePropertyFinancing[P]>
      : GetScalarType<T[P], AggregatePropertyFinancing[P]>
  }




  export type PropertyFinancingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PropertyFinancingWhereInput
    orderBy?: PropertyFinancingOrderByWithAggregationInput | PropertyFinancingOrderByWithAggregationInput[]
    by: PropertyFinancingScalarFieldEnum[] | PropertyFinancingScalarFieldEnum
    having?: PropertyFinancingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PropertyFinancingCountAggregateInputType | true
    _avg?: PropertyFinancingAvgAggregateInputType
    _sum?: PropertyFinancingSumAggregateInputType
    _min?: PropertyFinancingMinAggregateInputType
    _max?: PropertyFinancingMaxAggregateInputType
  }

  export type PropertyFinancingGroupByOutputType = {
    id: number
    totalValue: Decimal
    installments: number
    interest: Decimal
    downPayment: Decimal
    _count: PropertyFinancingCountAggregateOutputType | null
    _avg: PropertyFinancingAvgAggregateOutputType | null
    _sum: PropertyFinancingSumAggregateOutputType | null
    _min: PropertyFinancingMinAggregateOutputType | null
    _max: PropertyFinancingMaxAggregateOutputType | null
  }

  type GetPropertyFinancingGroupByPayload<T extends PropertyFinancingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PropertyFinancingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PropertyFinancingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PropertyFinancingGroupByOutputType[P]>
            : GetScalarType<T[P], PropertyFinancingGroupByOutputType[P]>
        }
      >
    >


  export type PropertyFinancingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    totalValue?: boolean
    installments?: boolean
    interest?: boolean
    downPayment?: boolean
    property?: boolean | PropertyFinancing$propertyArgs<ExtArgs>
  }, ExtArgs["result"]["propertyFinancing"]>

  export type PropertyFinancingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    totalValue?: boolean
    installments?: boolean
    interest?: boolean
    downPayment?: boolean
  }, ExtArgs["result"]["propertyFinancing"]>

  export type PropertyFinancingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    totalValue?: boolean
    installments?: boolean
    interest?: boolean
    downPayment?: boolean
  }, ExtArgs["result"]["propertyFinancing"]>

  export type PropertyFinancingSelectScalar = {
    id?: boolean
    totalValue?: boolean
    installments?: boolean
    interest?: boolean
    downPayment?: boolean
  }

  export type PropertyFinancingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "totalValue" | "installments" | "interest" | "downPayment", ExtArgs["result"]["propertyFinancing"]>
  export type PropertyFinancingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    property?: boolean | PropertyFinancing$propertyArgs<ExtArgs>
  }
  export type PropertyFinancingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PropertyFinancingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PropertyFinancingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PropertyFinancing"
    objects: {
      property: Prisma.$PropertyPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      totalValue: Prisma.Decimal
      installments: number
      interest: Prisma.Decimal
      downPayment: Prisma.Decimal
    }, ExtArgs["result"]["propertyFinancing"]>
    composites: {}
  }

  type PropertyFinancingGetPayload<S extends boolean | null | undefined | PropertyFinancingDefaultArgs> = $Result.GetResult<Prisma.$PropertyFinancingPayload, S>

  type PropertyFinancingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PropertyFinancingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PropertyFinancingCountAggregateInputType | true
    }

  export interface PropertyFinancingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PropertyFinancing'], meta: { name: 'PropertyFinancing' } }
    /**
     * Find zero or one PropertyFinancing that matches the filter.
     * @param {PropertyFinancingFindUniqueArgs} args - Arguments to find a PropertyFinancing
     * @example
     * // Get one PropertyFinancing
     * const propertyFinancing = await prisma.propertyFinancing.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PropertyFinancingFindUniqueArgs>(args: SelectSubset<T, PropertyFinancingFindUniqueArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PropertyFinancing that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PropertyFinancingFindUniqueOrThrowArgs} args - Arguments to find a PropertyFinancing
     * @example
     * // Get one PropertyFinancing
     * const propertyFinancing = await prisma.propertyFinancing.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PropertyFinancingFindUniqueOrThrowArgs>(args: SelectSubset<T, PropertyFinancingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PropertyFinancing that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingFindFirstArgs} args - Arguments to find a PropertyFinancing
     * @example
     * // Get one PropertyFinancing
     * const propertyFinancing = await prisma.propertyFinancing.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PropertyFinancingFindFirstArgs>(args?: SelectSubset<T, PropertyFinancingFindFirstArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PropertyFinancing that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingFindFirstOrThrowArgs} args - Arguments to find a PropertyFinancing
     * @example
     * // Get one PropertyFinancing
     * const propertyFinancing = await prisma.propertyFinancing.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PropertyFinancingFindFirstOrThrowArgs>(args?: SelectSubset<T, PropertyFinancingFindFirstOrThrowArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PropertyFinancings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PropertyFinancings
     * const propertyFinancings = await prisma.propertyFinancing.findMany()
     * 
     * // Get first 10 PropertyFinancings
     * const propertyFinancings = await prisma.propertyFinancing.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const propertyFinancingWithIdOnly = await prisma.propertyFinancing.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PropertyFinancingFindManyArgs>(args?: SelectSubset<T, PropertyFinancingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PropertyFinancing.
     * @param {PropertyFinancingCreateArgs} args - Arguments to create a PropertyFinancing.
     * @example
     * // Create one PropertyFinancing
     * const PropertyFinancing = await prisma.propertyFinancing.create({
     *   data: {
     *     // ... data to create a PropertyFinancing
     *   }
     * })
     * 
     */
    create<T extends PropertyFinancingCreateArgs>(args: SelectSubset<T, PropertyFinancingCreateArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PropertyFinancings.
     * @param {PropertyFinancingCreateManyArgs} args - Arguments to create many PropertyFinancings.
     * @example
     * // Create many PropertyFinancings
     * const propertyFinancing = await prisma.propertyFinancing.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PropertyFinancingCreateManyArgs>(args?: SelectSubset<T, PropertyFinancingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PropertyFinancings and returns the data saved in the database.
     * @param {PropertyFinancingCreateManyAndReturnArgs} args - Arguments to create many PropertyFinancings.
     * @example
     * // Create many PropertyFinancings
     * const propertyFinancing = await prisma.propertyFinancing.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PropertyFinancings and only return the `id`
     * const propertyFinancingWithIdOnly = await prisma.propertyFinancing.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PropertyFinancingCreateManyAndReturnArgs>(args?: SelectSubset<T, PropertyFinancingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PropertyFinancing.
     * @param {PropertyFinancingDeleteArgs} args - Arguments to delete one PropertyFinancing.
     * @example
     * // Delete one PropertyFinancing
     * const PropertyFinancing = await prisma.propertyFinancing.delete({
     *   where: {
     *     // ... filter to delete one PropertyFinancing
     *   }
     * })
     * 
     */
    delete<T extends PropertyFinancingDeleteArgs>(args: SelectSubset<T, PropertyFinancingDeleteArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PropertyFinancing.
     * @param {PropertyFinancingUpdateArgs} args - Arguments to update one PropertyFinancing.
     * @example
     * // Update one PropertyFinancing
     * const propertyFinancing = await prisma.propertyFinancing.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PropertyFinancingUpdateArgs>(args: SelectSubset<T, PropertyFinancingUpdateArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PropertyFinancings.
     * @param {PropertyFinancingDeleteManyArgs} args - Arguments to filter PropertyFinancings to delete.
     * @example
     * // Delete a few PropertyFinancings
     * const { count } = await prisma.propertyFinancing.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PropertyFinancingDeleteManyArgs>(args?: SelectSubset<T, PropertyFinancingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PropertyFinancings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PropertyFinancings
     * const propertyFinancing = await prisma.propertyFinancing.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PropertyFinancingUpdateManyArgs>(args: SelectSubset<T, PropertyFinancingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PropertyFinancings and returns the data updated in the database.
     * @param {PropertyFinancingUpdateManyAndReturnArgs} args - Arguments to update many PropertyFinancings.
     * @example
     * // Update many PropertyFinancings
     * const propertyFinancing = await prisma.propertyFinancing.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PropertyFinancings and only return the `id`
     * const propertyFinancingWithIdOnly = await prisma.propertyFinancing.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PropertyFinancingUpdateManyAndReturnArgs>(args: SelectSubset<T, PropertyFinancingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PropertyFinancing.
     * @param {PropertyFinancingUpsertArgs} args - Arguments to update or create a PropertyFinancing.
     * @example
     * // Update or create a PropertyFinancing
     * const propertyFinancing = await prisma.propertyFinancing.upsert({
     *   create: {
     *     // ... data to create a PropertyFinancing
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PropertyFinancing we want to update
     *   }
     * })
     */
    upsert<T extends PropertyFinancingUpsertArgs>(args: SelectSubset<T, PropertyFinancingUpsertArgs<ExtArgs>>): Prisma__PropertyFinancingClient<$Result.GetResult<Prisma.$PropertyFinancingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PropertyFinancings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingCountArgs} args - Arguments to filter PropertyFinancings to count.
     * @example
     * // Count the number of PropertyFinancings
     * const count = await prisma.propertyFinancing.count({
     *   where: {
     *     // ... the filter for the PropertyFinancings we want to count
     *   }
     * })
    **/
    count<T extends PropertyFinancingCountArgs>(
      args?: Subset<T, PropertyFinancingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PropertyFinancingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PropertyFinancing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PropertyFinancingAggregateArgs>(args: Subset<T, PropertyFinancingAggregateArgs>): Prisma.PrismaPromise<GetPropertyFinancingAggregateType<T>>

    /**
     * Group by PropertyFinancing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropertyFinancingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PropertyFinancingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PropertyFinancingGroupByArgs['orderBy'] }
        : { orderBy?: PropertyFinancingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PropertyFinancingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPropertyFinancingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PropertyFinancing model
   */
  readonly fields: PropertyFinancingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PropertyFinancing.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PropertyFinancingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    property<T extends PropertyFinancing$propertyArgs<ExtArgs> = {}>(args?: Subset<T, PropertyFinancing$propertyArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PropertyFinancing model
   */
  interface PropertyFinancingFieldRefs {
    readonly id: FieldRef<"PropertyFinancing", 'Int'>
    readonly totalValue: FieldRef<"PropertyFinancing", 'Decimal'>
    readonly installments: FieldRef<"PropertyFinancing", 'Int'>
    readonly interest: FieldRef<"PropertyFinancing", 'Decimal'>
    readonly downPayment: FieldRef<"PropertyFinancing", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * PropertyFinancing findUnique
   */
  export type PropertyFinancingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * Filter, which PropertyFinancing to fetch.
     */
    where: PropertyFinancingWhereUniqueInput
  }

  /**
   * PropertyFinancing findUniqueOrThrow
   */
  export type PropertyFinancingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * Filter, which PropertyFinancing to fetch.
     */
    where: PropertyFinancingWhereUniqueInput
  }

  /**
   * PropertyFinancing findFirst
   */
  export type PropertyFinancingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * Filter, which PropertyFinancing to fetch.
     */
    where?: PropertyFinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PropertyFinancings to fetch.
     */
    orderBy?: PropertyFinancingOrderByWithRelationInput | PropertyFinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PropertyFinancings.
     */
    cursor?: PropertyFinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PropertyFinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PropertyFinancings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PropertyFinancings.
     */
    distinct?: PropertyFinancingScalarFieldEnum | PropertyFinancingScalarFieldEnum[]
  }

  /**
   * PropertyFinancing findFirstOrThrow
   */
  export type PropertyFinancingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * Filter, which PropertyFinancing to fetch.
     */
    where?: PropertyFinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PropertyFinancings to fetch.
     */
    orderBy?: PropertyFinancingOrderByWithRelationInput | PropertyFinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PropertyFinancings.
     */
    cursor?: PropertyFinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PropertyFinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PropertyFinancings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PropertyFinancings.
     */
    distinct?: PropertyFinancingScalarFieldEnum | PropertyFinancingScalarFieldEnum[]
  }

  /**
   * PropertyFinancing findMany
   */
  export type PropertyFinancingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * Filter, which PropertyFinancings to fetch.
     */
    where?: PropertyFinancingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PropertyFinancings to fetch.
     */
    orderBy?: PropertyFinancingOrderByWithRelationInput | PropertyFinancingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PropertyFinancings.
     */
    cursor?: PropertyFinancingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PropertyFinancings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PropertyFinancings.
     */
    skip?: number
    distinct?: PropertyFinancingScalarFieldEnum | PropertyFinancingScalarFieldEnum[]
  }

  /**
   * PropertyFinancing create
   */
  export type PropertyFinancingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * The data needed to create a PropertyFinancing.
     */
    data: XOR<PropertyFinancingCreateInput, PropertyFinancingUncheckedCreateInput>
  }

  /**
   * PropertyFinancing createMany
   */
  export type PropertyFinancingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PropertyFinancings.
     */
    data: PropertyFinancingCreateManyInput | PropertyFinancingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PropertyFinancing createManyAndReturn
   */
  export type PropertyFinancingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * The data used to create many PropertyFinancings.
     */
    data: PropertyFinancingCreateManyInput | PropertyFinancingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PropertyFinancing update
   */
  export type PropertyFinancingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * The data needed to update a PropertyFinancing.
     */
    data: XOR<PropertyFinancingUpdateInput, PropertyFinancingUncheckedUpdateInput>
    /**
     * Choose, which PropertyFinancing to update.
     */
    where: PropertyFinancingWhereUniqueInput
  }

  /**
   * PropertyFinancing updateMany
   */
  export type PropertyFinancingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PropertyFinancings.
     */
    data: XOR<PropertyFinancingUpdateManyMutationInput, PropertyFinancingUncheckedUpdateManyInput>
    /**
     * Filter which PropertyFinancings to update
     */
    where?: PropertyFinancingWhereInput
    /**
     * Limit how many PropertyFinancings to update.
     */
    limit?: number
  }

  /**
   * PropertyFinancing updateManyAndReturn
   */
  export type PropertyFinancingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * The data used to update PropertyFinancings.
     */
    data: XOR<PropertyFinancingUpdateManyMutationInput, PropertyFinancingUncheckedUpdateManyInput>
    /**
     * Filter which PropertyFinancings to update
     */
    where?: PropertyFinancingWhereInput
    /**
     * Limit how many PropertyFinancings to update.
     */
    limit?: number
  }

  /**
   * PropertyFinancing upsert
   */
  export type PropertyFinancingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * The filter to search for the PropertyFinancing to update in case it exists.
     */
    where: PropertyFinancingWhereUniqueInput
    /**
     * In case the PropertyFinancing found by the `where` argument doesn't exist, create a new PropertyFinancing with this data.
     */
    create: XOR<PropertyFinancingCreateInput, PropertyFinancingUncheckedCreateInput>
    /**
     * In case the PropertyFinancing was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PropertyFinancingUpdateInput, PropertyFinancingUncheckedUpdateInput>
  }

  /**
   * PropertyFinancing delete
   */
  export type PropertyFinancingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
    /**
     * Filter which PropertyFinancing to delete.
     */
    where: PropertyFinancingWhereUniqueInput
  }

  /**
   * PropertyFinancing deleteMany
   */
  export type PropertyFinancingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PropertyFinancings to delete
     */
    where?: PropertyFinancingWhereInput
    /**
     * Limit how many PropertyFinancings to delete.
     */
    limit?: number
  }

  /**
   * PropertyFinancing.property
   */
  export type PropertyFinancing$propertyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property
     */
    select?: PropertySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property
     */
    omit?: PropertyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyInclude<ExtArgs> | null
    where?: PropertyWhereInput
  }

  /**
   * PropertyFinancing without action
   */
  export type PropertyFinancingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropertyFinancing
     */
    select?: PropertyFinancingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PropertyFinancing
     */
    omit?: PropertyFinancingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropertyFinancingInclude<ExtArgs> | null
  }


  /**
   * Model Transaction
   */

  export type AggregateTransaction = {
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  export type TransactionAvgAggregateOutputType = {
    id: number | null
    value: Decimal | null
  }

  export type TransactionSumAggregateOutputType = {
    id: number | null
    value: Decimal | null
  }

  export type TransactionMinAggregateOutputType = {
    id: number | null
    type: $Enums.TransactionType | null
    value: Decimal | null
    date: Date | null
  }

  export type TransactionMaxAggregateOutputType = {
    id: number | null
    type: $Enums.TransactionType | null
    value: Decimal | null
    date: Date | null
  }

  export type TransactionCountAggregateOutputType = {
    id: number
    type: number
    value: number
    date: number
    _all: number
  }


  export type TransactionAvgAggregateInputType = {
    id?: true
    value?: true
  }

  export type TransactionSumAggregateInputType = {
    id?: true
    value?: true
  }

  export type TransactionMinAggregateInputType = {
    id?: true
    type?: true
    value?: true
    date?: true
  }

  export type TransactionMaxAggregateInputType = {
    id?: true
    type?: true
    value?: true
    date?: true
  }

  export type TransactionCountAggregateInputType = {
    id?: true
    type?: true
    value?: true
    date?: true
    _all?: true
  }

  export type TransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction to aggregate.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Transactions
    **/
    _count?: true | TransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionMaxAggregateInputType
  }

  export type GetTransactionAggregateType<T extends TransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaction[P]>
      : GetScalarType<T[P], AggregateTransaction[P]>
  }




  export type TransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithAggregationInput | TransactionOrderByWithAggregationInput[]
    by: TransactionScalarFieldEnum[] | TransactionScalarFieldEnum
    having?: TransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionCountAggregateInputType | true
    _avg?: TransactionAvgAggregateInputType
    _sum?: TransactionSumAggregateInputType
    _min?: TransactionMinAggregateInputType
    _max?: TransactionMaxAggregateInputType
  }

  export type TransactionGroupByOutputType = {
    id: number
    type: $Enums.TransactionType
    value: Decimal
    date: Date
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  type GetTransactionGroupByPayload<T extends TransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionGroupByOutputType[P]>
        }
      >
    >


  export type TransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    value?: boolean
    date?: boolean
    period_data?: boolean | Transaction$period_dataArgs<ExtArgs>
    simulations?: boolean | Transaction$simulationsArgs<ExtArgs>
    _count?: boolean | TransactionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    value?: boolean
    date?: boolean
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    value?: boolean
    date?: boolean
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectScalar = {
    id?: boolean
    type?: boolean
    value?: boolean
    date?: boolean
  }

  export type TransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "type" | "value" | "date", ExtArgs["result"]["transaction"]>
  export type TransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    period_data?: boolean | Transaction$period_dataArgs<ExtArgs>
    simulations?: boolean | Transaction$simulationsArgs<ExtArgs>
    _count?: boolean | TransactionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Transaction"
    objects: {
      period_data: Prisma.$PeriodicTransactionPayload<ExtArgs> | null
      simulations: Prisma.$Transaction_SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      type: $Enums.TransactionType
      value: Prisma.Decimal
      date: Date
    }, ExtArgs["result"]["transaction"]>
    composites: {}
  }

  type TransactionGetPayload<S extends boolean | null | undefined | TransactionDefaultArgs> = $Result.GetResult<Prisma.$TransactionPayload, S>

  type TransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionCountAggregateInputType | true
    }

  export interface TransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Transaction'], meta: { name: 'Transaction' } }
    /**
     * Find zero or one Transaction that matches the filter.
     * @param {TransactionFindUniqueArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionFindUniqueArgs>(args: SelectSubset<T, TransactionFindUniqueArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionFindUniqueOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionFindFirstArgs>(args?: SelectSubset<T, TransactionFindFirstArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transactions
     * const transactions = await prisma.transaction.findMany()
     * 
     * // Get first 10 Transactions
     * const transactions = await prisma.transaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionWithIdOnly = await prisma.transaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionFindManyArgs>(args?: SelectSubset<T, TransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaction.
     * @param {TransactionCreateArgs} args - Arguments to create a Transaction.
     * @example
     * // Create one Transaction
     * const Transaction = await prisma.transaction.create({
     *   data: {
     *     // ... data to create a Transaction
     *   }
     * })
     * 
     */
    create<T extends TransactionCreateArgs>(args: SelectSubset<T, TransactionCreateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transactions.
     * @param {TransactionCreateManyArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionCreateManyArgs>(args?: SelectSubset<T, TransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Transactions and returns the data saved in the database.
     * @param {TransactionCreateManyAndReturnArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Transaction.
     * @param {TransactionDeleteArgs} args - Arguments to delete one Transaction.
     * @example
     * // Delete one Transaction
     * const Transaction = await prisma.transaction.delete({
     *   where: {
     *     // ... filter to delete one Transaction
     *   }
     * })
     * 
     */
    delete<T extends TransactionDeleteArgs>(args: SelectSubset<T, TransactionDeleteArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaction.
     * @param {TransactionUpdateArgs} args - Arguments to update one Transaction.
     * @example
     * // Update one Transaction
     * const transaction = await prisma.transaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionUpdateArgs>(args: SelectSubset<T, TransactionUpdateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transactions.
     * @param {TransactionDeleteManyArgs} args - Arguments to filter Transactions to delete.
     * @example
     * // Delete a few Transactions
     * const { count } = await prisma.transaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionDeleteManyArgs>(args?: SelectSubset<T, TransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionUpdateManyArgs>(args: SelectSubset<T, TransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions and returns the data updated in the database.
     * @param {TransactionUpdateManyAndReturnArgs} args - Arguments to update many Transactions.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Transaction.
     * @param {TransactionUpsertArgs} args - Arguments to update or create a Transaction.
     * @example
     * // Update or create a Transaction
     * const transaction = await prisma.transaction.upsert({
     *   create: {
     *     // ... data to create a Transaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaction we want to update
     *   }
     * })
     */
    upsert<T extends TransactionUpsertArgs>(args: SelectSubset<T, TransactionUpsertArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCountArgs} args - Arguments to filter Transactions to count.
     * @example
     * // Count the number of Transactions
     * const count = await prisma.transaction.count({
     *   where: {
     *     // ... the filter for the Transactions we want to count
     *   }
     * })
    **/
    count<T extends TransactionCountArgs>(
      args?: Subset<T, TransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionAggregateArgs>(args: Subset<T, TransactionAggregateArgs>): Prisma.PrismaPromise<GetTransactionAggregateType<T>>

    /**
     * Group by Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionGroupByArgs['orderBy'] }
        : { orderBy?: TransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Transaction model
   */
  readonly fields: TransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Transaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    period_data<T extends Transaction$period_dataArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$period_dataArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    simulations<T extends Transaction$simulationsArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Transaction model
   */
  interface TransactionFieldRefs {
    readonly id: FieldRef<"Transaction", 'Int'>
    readonly type: FieldRef<"Transaction", 'TransactionType'>
    readonly value: FieldRef<"Transaction", 'Decimal'>
    readonly date: FieldRef<"Transaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Transaction findUnique
   */
  export type TransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findUniqueOrThrow
   */
  export type TransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findFirst
   */
  export type TransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findFirstOrThrow
   */
  export type TransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findMany
   */
  export type TransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transactions to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction create
   */
  export type TransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a Transaction.
     */
    data: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
  }

  /**
   * Transaction createMany
   */
  export type TransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction createManyAndReturn
   */
  export type TransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction update
   */
  export type TransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a Transaction.
     */
    data: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
    /**
     * Choose, which Transaction to update.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction updateMany
   */
  export type TransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction updateManyAndReturn
   */
  export type TransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction upsert
   */
  export type TransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the Transaction to update in case it exists.
     */
    where: TransactionWhereUniqueInput
    /**
     * In case the Transaction found by the `where` argument doesn't exist, create a new Transaction with this data.
     */
    create: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
    /**
     * In case the Transaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
  }

  /**
   * Transaction delete
   */
  export type TransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter which Transaction to delete.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction deleteMany
   */
  export type TransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transactions to delete
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to delete.
     */
    limit?: number
  }

  /**
   * Transaction.period_data
   */
  export type Transaction$period_dataArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    where?: PeriodicTransactionWhereInput
  }

  /**
   * Transaction.simulations
   */
  export type Transaction$simulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    where?: Transaction_SimulationWhereInput
    orderBy?: Transaction_SimulationOrderByWithRelationInput | Transaction_SimulationOrderByWithRelationInput[]
    cursor?: Transaction_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Transaction_SimulationScalarFieldEnum | Transaction_SimulationScalarFieldEnum[]
  }

  /**
   * Transaction without action
   */
  export type TransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
  }


  /**
   * Model PeriodicTransaction
   */

  export type AggregatePeriodicTransaction = {
    _count: PeriodicTransactionCountAggregateOutputType | null
    _avg: PeriodicTransactionAvgAggregateOutputType | null
    _sum: PeriodicTransactionSumAggregateOutputType | null
    _min: PeriodicTransactionMinAggregateOutputType | null
    _max: PeriodicTransactionMaxAggregateOutputType | null
  }

  export type PeriodicTransactionAvgAggregateOutputType = {
    id: number | null
    transactionId: number | null
  }

  export type PeriodicTransactionSumAggregateOutputType = {
    id: number | null
    transactionId: number | null
  }

  export type PeriodicTransactionMinAggregateOutputType = {
    id: number | null
    frequency: $Enums.Frequency | null
    start_date: Date | null
    end_date: Date | null
    transactionId: number | null
  }

  export type PeriodicTransactionMaxAggregateOutputType = {
    id: number | null
    frequency: $Enums.Frequency | null
    start_date: Date | null
    end_date: Date | null
    transactionId: number | null
  }

  export type PeriodicTransactionCountAggregateOutputType = {
    id: number
    frequency: number
    start_date: number
    end_date: number
    transactionId: number
    _all: number
  }


  export type PeriodicTransactionAvgAggregateInputType = {
    id?: true
    transactionId?: true
  }

  export type PeriodicTransactionSumAggregateInputType = {
    id?: true
    transactionId?: true
  }

  export type PeriodicTransactionMinAggregateInputType = {
    id?: true
    frequency?: true
    start_date?: true
    end_date?: true
    transactionId?: true
  }

  export type PeriodicTransactionMaxAggregateInputType = {
    id?: true
    frequency?: true
    start_date?: true
    end_date?: true
    transactionId?: true
  }

  export type PeriodicTransactionCountAggregateInputType = {
    id?: true
    frequency?: true
    start_date?: true
    end_date?: true
    transactionId?: true
    _all?: true
  }

  export type PeriodicTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PeriodicTransaction to aggregate.
     */
    where?: PeriodicTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransactions to fetch.
     */
    orderBy?: PeriodicTransactionOrderByWithRelationInput | PeriodicTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PeriodicTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PeriodicTransactions
    **/
    _count?: true | PeriodicTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PeriodicTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PeriodicTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PeriodicTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PeriodicTransactionMaxAggregateInputType
  }

  export type GetPeriodicTransactionAggregateType<T extends PeriodicTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregatePeriodicTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePeriodicTransaction[P]>
      : GetScalarType<T[P], AggregatePeriodicTransaction[P]>
  }




  export type PeriodicTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PeriodicTransactionWhereInput
    orderBy?: PeriodicTransactionOrderByWithAggregationInput | PeriodicTransactionOrderByWithAggregationInput[]
    by: PeriodicTransactionScalarFieldEnum[] | PeriodicTransactionScalarFieldEnum
    having?: PeriodicTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PeriodicTransactionCountAggregateInputType | true
    _avg?: PeriodicTransactionAvgAggregateInputType
    _sum?: PeriodicTransactionSumAggregateInputType
    _min?: PeriodicTransactionMinAggregateInputType
    _max?: PeriodicTransactionMaxAggregateInputType
  }

  export type PeriodicTransactionGroupByOutputType = {
    id: number
    frequency: $Enums.Frequency
    start_date: Date
    end_date: Date | null
    transactionId: number
    _count: PeriodicTransactionCountAggregateOutputType | null
    _avg: PeriodicTransactionAvgAggregateOutputType | null
    _sum: PeriodicTransactionSumAggregateOutputType | null
    _min: PeriodicTransactionMinAggregateOutputType | null
    _max: PeriodicTransactionMaxAggregateOutputType | null
  }

  type GetPeriodicTransactionGroupByPayload<T extends PeriodicTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PeriodicTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PeriodicTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PeriodicTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], PeriodicTransactionGroupByOutputType[P]>
        }
      >
    >


  export type PeriodicTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    frequency?: boolean
    start_date?: boolean
    end_date?: boolean
    transactionId?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
    PeriodicTransaction_Simulation?: boolean | PeriodicTransaction$PeriodicTransaction_SimulationArgs<ExtArgs>
    _count?: boolean | PeriodicTransactionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["periodicTransaction"]>

  export type PeriodicTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    frequency?: boolean
    start_date?: boolean
    end_date?: boolean
    transactionId?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["periodicTransaction"]>

  export type PeriodicTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    frequency?: boolean
    start_date?: boolean
    end_date?: boolean
    transactionId?: boolean
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["periodicTransaction"]>

  export type PeriodicTransactionSelectScalar = {
    id?: boolean
    frequency?: boolean
    start_date?: boolean
    end_date?: boolean
    transactionId?: boolean
  }

  export type PeriodicTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "frequency" | "start_date" | "end_date" | "transactionId", ExtArgs["result"]["periodicTransaction"]>
  export type PeriodicTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
    PeriodicTransaction_Simulation?: boolean | PeriodicTransaction$PeriodicTransaction_SimulationArgs<ExtArgs>
    _count?: boolean | PeriodicTransactionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PeriodicTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type PeriodicTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }

  export type $PeriodicTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PeriodicTransaction"
    objects: {
      transaction: Prisma.$TransactionPayload<ExtArgs>
      PeriodicTransaction_Simulation: Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      frequency: $Enums.Frequency
      start_date: Date
      end_date: Date | null
      transactionId: number
    }, ExtArgs["result"]["periodicTransaction"]>
    composites: {}
  }

  type PeriodicTransactionGetPayload<S extends boolean | null | undefined | PeriodicTransactionDefaultArgs> = $Result.GetResult<Prisma.$PeriodicTransactionPayload, S>

  type PeriodicTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PeriodicTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PeriodicTransactionCountAggregateInputType | true
    }

  export interface PeriodicTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PeriodicTransaction'], meta: { name: 'PeriodicTransaction' } }
    /**
     * Find zero or one PeriodicTransaction that matches the filter.
     * @param {PeriodicTransactionFindUniqueArgs} args - Arguments to find a PeriodicTransaction
     * @example
     * // Get one PeriodicTransaction
     * const periodicTransaction = await prisma.periodicTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PeriodicTransactionFindUniqueArgs>(args: SelectSubset<T, PeriodicTransactionFindUniqueArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PeriodicTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PeriodicTransactionFindUniqueOrThrowArgs} args - Arguments to find a PeriodicTransaction
     * @example
     * // Get one PeriodicTransaction
     * const periodicTransaction = await prisma.periodicTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PeriodicTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, PeriodicTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PeriodicTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionFindFirstArgs} args - Arguments to find a PeriodicTransaction
     * @example
     * // Get one PeriodicTransaction
     * const periodicTransaction = await prisma.periodicTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PeriodicTransactionFindFirstArgs>(args?: SelectSubset<T, PeriodicTransactionFindFirstArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PeriodicTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionFindFirstOrThrowArgs} args - Arguments to find a PeriodicTransaction
     * @example
     * // Get one PeriodicTransaction
     * const periodicTransaction = await prisma.periodicTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PeriodicTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, PeriodicTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PeriodicTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PeriodicTransactions
     * const periodicTransactions = await prisma.periodicTransaction.findMany()
     * 
     * // Get first 10 PeriodicTransactions
     * const periodicTransactions = await prisma.periodicTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const periodicTransactionWithIdOnly = await prisma.periodicTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PeriodicTransactionFindManyArgs>(args?: SelectSubset<T, PeriodicTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PeriodicTransaction.
     * @param {PeriodicTransactionCreateArgs} args - Arguments to create a PeriodicTransaction.
     * @example
     * // Create one PeriodicTransaction
     * const PeriodicTransaction = await prisma.periodicTransaction.create({
     *   data: {
     *     // ... data to create a PeriodicTransaction
     *   }
     * })
     * 
     */
    create<T extends PeriodicTransactionCreateArgs>(args: SelectSubset<T, PeriodicTransactionCreateArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PeriodicTransactions.
     * @param {PeriodicTransactionCreateManyArgs} args - Arguments to create many PeriodicTransactions.
     * @example
     * // Create many PeriodicTransactions
     * const periodicTransaction = await prisma.periodicTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PeriodicTransactionCreateManyArgs>(args?: SelectSubset<T, PeriodicTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PeriodicTransactions and returns the data saved in the database.
     * @param {PeriodicTransactionCreateManyAndReturnArgs} args - Arguments to create many PeriodicTransactions.
     * @example
     * // Create many PeriodicTransactions
     * const periodicTransaction = await prisma.periodicTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PeriodicTransactions and only return the `id`
     * const periodicTransactionWithIdOnly = await prisma.periodicTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PeriodicTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, PeriodicTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PeriodicTransaction.
     * @param {PeriodicTransactionDeleteArgs} args - Arguments to delete one PeriodicTransaction.
     * @example
     * // Delete one PeriodicTransaction
     * const PeriodicTransaction = await prisma.periodicTransaction.delete({
     *   where: {
     *     // ... filter to delete one PeriodicTransaction
     *   }
     * })
     * 
     */
    delete<T extends PeriodicTransactionDeleteArgs>(args: SelectSubset<T, PeriodicTransactionDeleteArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PeriodicTransaction.
     * @param {PeriodicTransactionUpdateArgs} args - Arguments to update one PeriodicTransaction.
     * @example
     * // Update one PeriodicTransaction
     * const periodicTransaction = await prisma.periodicTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PeriodicTransactionUpdateArgs>(args: SelectSubset<T, PeriodicTransactionUpdateArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PeriodicTransactions.
     * @param {PeriodicTransactionDeleteManyArgs} args - Arguments to filter PeriodicTransactions to delete.
     * @example
     * // Delete a few PeriodicTransactions
     * const { count } = await prisma.periodicTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PeriodicTransactionDeleteManyArgs>(args?: SelectSubset<T, PeriodicTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PeriodicTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PeriodicTransactions
     * const periodicTransaction = await prisma.periodicTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PeriodicTransactionUpdateManyArgs>(args: SelectSubset<T, PeriodicTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PeriodicTransactions and returns the data updated in the database.
     * @param {PeriodicTransactionUpdateManyAndReturnArgs} args - Arguments to update many PeriodicTransactions.
     * @example
     * // Update many PeriodicTransactions
     * const periodicTransaction = await prisma.periodicTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PeriodicTransactions and only return the `id`
     * const periodicTransactionWithIdOnly = await prisma.periodicTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PeriodicTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, PeriodicTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PeriodicTransaction.
     * @param {PeriodicTransactionUpsertArgs} args - Arguments to update or create a PeriodicTransaction.
     * @example
     * // Update or create a PeriodicTransaction
     * const periodicTransaction = await prisma.periodicTransaction.upsert({
     *   create: {
     *     // ... data to create a PeriodicTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PeriodicTransaction we want to update
     *   }
     * })
     */
    upsert<T extends PeriodicTransactionUpsertArgs>(args: SelectSubset<T, PeriodicTransactionUpsertArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PeriodicTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionCountArgs} args - Arguments to filter PeriodicTransactions to count.
     * @example
     * // Count the number of PeriodicTransactions
     * const count = await prisma.periodicTransaction.count({
     *   where: {
     *     // ... the filter for the PeriodicTransactions we want to count
     *   }
     * })
    **/
    count<T extends PeriodicTransactionCountArgs>(
      args?: Subset<T, PeriodicTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PeriodicTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PeriodicTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PeriodicTransactionAggregateArgs>(args: Subset<T, PeriodicTransactionAggregateArgs>): Prisma.PrismaPromise<GetPeriodicTransactionAggregateType<T>>

    /**
     * Group by PeriodicTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PeriodicTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PeriodicTransactionGroupByArgs['orderBy'] }
        : { orderBy?: PeriodicTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PeriodicTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPeriodicTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PeriodicTransaction model
   */
  readonly fields: PeriodicTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PeriodicTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PeriodicTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transaction<T extends TransactionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionDefaultArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    PeriodicTransaction_Simulation<T extends PeriodicTransaction$PeriodicTransaction_SimulationArgs<ExtArgs> = {}>(args?: Subset<T, PeriodicTransaction$PeriodicTransaction_SimulationArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PeriodicTransaction model
   */
  interface PeriodicTransactionFieldRefs {
    readonly id: FieldRef<"PeriodicTransaction", 'Int'>
    readonly frequency: FieldRef<"PeriodicTransaction", 'Frequency'>
    readonly start_date: FieldRef<"PeriodicTransaction", 'DateTime'>
    readonly end_date: FieldRef<"PeriodicTransaction", 'DateTime'>
    readonly transactionId: FieldRef<"PeriodicTransaction", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PeriodicTransaction findUnique
   */
  export type PeriodicTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction to fetch.
     */
    where: PeriodicTransactionWhereUniqueInput
  }

  /**
   * PeriodicTransaction findUniqueOrThrow
   */
  export type PeriodicTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction to fetch.
     */
    where: PeriodicTransactionWhereUniqueInput
  }

  /**
   * PeriodicTransaction findFirst
   */
  export type PeriodicTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction to fetch.
     */
    where?: PeriodicTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransactions to fetch.
     */
    orderBy?: PeriodicTransactionOrderByWithRelationInput | PeriodicTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PeriodicTransactions.
     */
    cursor?: PeriodicTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriodicTransactions.
     */
    distinct?: PeriodicTransactionScalarFieldEnum | PeriodicTransactionScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction findFirstOrThrow
   */
  export type PeriodicTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction to fetch.
     */
    where?: PeriodicTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransactions to fetch.
     */
    orderBy?: PeriodicTransactionOrderByWithRelationInput | PeriodicTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PeriodicTransactions.
     */
    cursor?: PeriodicTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriodicTransactions.
     */
    distinct?: PeriodicTransactionScalarFieldEnum | PeriodicTransactionScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction findMany
   */
  export type PeriodicTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransactions to fetch.
     */
    where?: PeriodicTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransactions to fetch.
     */
    orderBy?: PeriodicTransactionOrderByWithRelationInput | PeriodicTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PeriodicTransactions.
     */
    cursor?: PeriodicTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransactions.
     */
    skip?: number
    distinct?: PeriodicTransactionScalarFieldEnum | PeriodicTransactionScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction create
   */
  export type PeriodicTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a PeriodicTransaction.
     */
    data: XOR<PeriodicTransactionCreateInput, PeriodicTransactionUncheckedCreateInput>
  }

  /**
   * PeriodicTransaction createMany
   */
  export type PeriodicTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PeriodicTransactions.
     */
    data: PeriodicTransactionCreateManyInput | PeriodicTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PeriodicTransaction createManyAndReturn
   */
  export type PeriodicTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many PeriodicTransactions.
     */
    data: PeriodicTransactionCreateManyInput | PeriodicTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PeriodicTransaction update
   */
  export type PeriodicTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a PeriodicTransaction.
     */
    data: XOR<PeriodicTransactionUpdateInput, PeriodicTransactionUncheckedUpdateInput>
    /**
     * Choose, which PeriodicTransaction to update.
     */
    where: PeriodicTransactionWhereUniqueInput
  }

  /**
   * PeriodicTransaction updateMany
   */
  export type PeriodicTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PeriodicTransactions.
     */
    data: XOR<PeriodicTransactionUpdateManyMutationInput, PeriodicTransactionUncheckedUpdateManyInput>
    /**
     * Filter which PeriodicTransactions to update
     */
    where?: PeriodicTransactionWhereInput
    /**
     * Limit how many PeriodicTransactions to update.
     */
    limit?: number
  }

  /**
   * PeriodicTransaction updateManyAndReturn
   */
  export type PeriodicTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * The data used to update PeriodicTransactions.
     */
    data: XOR<PeriodicTransactionUpdateManyMutationInput, PeriodicTransactionUncheckedUpdateManyInput>
    /**
     * Filter which PeriodicTransactions to update
     */
    where?: PeriodicTransactionWhereInput
    /**
     * Limit how many PeriodicTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PeriodicTransaction upsert
   */
  export type PeriodicTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the PeriodicTransaction to update in case it exists.
     */
    where: PeriodicTransactionWhereUniqueInput
    /**
     * In case the PeriodicTransaction found by the `where` argument doesn't exist, create a new PeriodicTransaction with this data.
     */
    create: XOR<PeriodicTransactionCreateInput, PeriodicTransactionUncheckedCreateInput>
    /**
     * In case the PeriodicTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PeriodicTransactionUpdateInput, PeriodicTransactionUncheckedUpdateInput>
  }

  /**
   * PeriodicTransaction delete
   */
  export type PeriodicTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
    /**
     * Filter which PeriodicTransaction to delete.
     */
    where: PeriodicTransactionWhereUniqueInput
  }

  /**
   * PeriodicTransaction deleteMany
   */
  export type PeriodicTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PeriodicTransactions to delete
     */
    where?: PeriodicTransactionWhereInput
    /**
     * Limit how many PeriodicTransactions to delete.
     */
    limit?: number
  }

  /**
   * PeriodicTransaction.PeriodicTransaction_Simulation
   */
  export type PeriodicTransaction$PeriodicTransaction_SimulationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    where?: PeriodicTransaction_SimulationWhereInput
    orderBy?: PeriodicTransaction_SimulationOrderByWithRelationInput | PeriodicTransaction_SimulationOrderByWithRelationInput[]
    cursor?: PeriodicTransaction_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PeriodicTransaction_SimulationScalarFieldEnum | PeriodicTransaction_SimulationScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction without action
   */
  export type PeriodicTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction
     */
    select?: PeriodicTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction
     */
    omit?: PeriodicTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransactionInclude<ExtArgs> | null
  }


  /**
   * Model Insurance
   */

  export type AggregateInsurance = {
    _count: InsuranceCountAggregateOutputType | null
    _avg: InsuranceAvgAggregateOutputType | null
    _sum: InsuranceSumAggregateOutputType | null
    _min: InsuranceMinAggregateOutputType | null
    _max: InsuranceMaxAggregateOutputType | null
  }

  export type InsuranceAvgAggregateOutputType = {
    id: number | null
    premium: Decimal | null
    insured_value: Decimal | null
  }

  export type InsuranceSumAggregateOutputType = {
    id: number | null
    premium: Decimal | null
    insured_value: Decimal | null
  }

  export type InsuranceMinAggregateOutputType = {
    id: number | null
    name: string | null
    type: $Enums.InsuranceType | null
    premium: Decimal | null
    insured_value: Decimal | null
    start_date: Date | null
    end_date: Date | null
  }

  export type InsuranceMaxAggregateOutputType = {
    id: number | null
    name: string | null
    type: $Enums.InsuranceType | null
    premium: Decimal | null
    insured_value: Decimal | null
    start_date: Date | null
    end_date: Date | null
  }

  export type InsuranceCountAggregateOutputType = {
    id: number
    name: number
    type: number
    premium: number
    insured_value: number
    start_date: number
    end_date: number
    _all: number
  }


  export type InsuranceAvgAggregateInputType = {
    id?: true
    premium?: true
    insured_value?: true
  }

  export type InsuranceSumAggregateInputType = {
    id?: true
    premium?: true
    insured_value?: true
  }

  export type InsuranceMinAggregateInputType = {
    id?: true
    name?: true
    type?: true
    premium?: true
    insured_value?: true
    start_date?: true
    end_date?: true
  }

  export type InsuranceMaxAggregateInputType = {
    id?: true
    name?: true
    type?: true
    premium?: true
    insured_value?: true
    start_date?: true
    end_date?: true
  }

  export type InsuranceCountAggregateInputType = {
    id?: true
    name?: true
    type?: true
    premium?: true
    insured_value?: true
    start_date?: true
    end_date?: true
    _all?: true
  }

  export type InsuranceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Insurance to aggregate.
     */
    where?: InsuranceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurances to fetch.
     */
    orderBy?: InsuranceOrderByWithRelationInput | InsuranceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InsuranceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Insurances
    **/
    _count?: true | InsuranceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InsuranceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InsuranceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InsuranceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InsuranceMaxAggregateInputType
  }

  export type GetInsuranceAggregateType<T extends InsuranceAggregateArgs> = {
        [P in keyof T & keyof AggregateInsurance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInsurance[P]>
      : GetScalarType<T[P], AggregateInsurance[P]>
  }




  export type InsuranceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InsuranceWhereInput
    orderBy?: InsuranceOrderByWithAggregationInput | InsuranceOrderByWithAggregationInput[]
    by: InsuranceScalarFieldEnum[] | InsuranceScalarFieldEnum
    having?: InsuranceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InsuranceCountAggregateInputType | true
    _avg?: InsuranceAvgAggregateInputType
    _sum?: InsuranceSumAggregateInputType
    _min?: InsuranceMinAggregateInputType
    _max?: InsuranceMaxAggregateInputType
  }

  export type InsuranceGroupByOutputType = {
    id: number
    name: string
    type: $Enums.InsuranceType
    premium: Decimal
    insured_value: Decimal
    start_date: Date
    end_date: Date | null
    _count: InsuranceCountAggregateOutputType | null
    _avg: InsuranceAvgAggregateOutputType | null
    _sum: InsuranceSumAggregateOutputType | null
    _min: InsuranceMinAggregateOutputType | null
    _max: InsuranceMaxAggregateOutputType | null
  }

  type GetInsuranceGroupByPayload<T extends InsuranceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InsuranceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InsuranceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InsuranceGroupByOutputType[P]>
            : GetScalarType<T[P], InsuranceGroupByOutputType[P]>
        }
      >
    >


  export type InsuranceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    premium?: boolean
    insured_value?: boolean
    start_date?: boolean
    end_date?: boolean
    simulations?: boolean | Insurance$simulationsArgs<ExtArgs>
    _count?: boolean | InsuranceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["insurance"]>

  export type InsuranceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    premium?: boolean
    insured_value?: boolean
    start_date?: boolean
    end_date?: boolean
  }, ExtArgs["result"]["insurance"]>

  export type InsuranceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    premium?: boolean
    insured_value?: boolean
    start_date?: boolean
    end_date?: boolean
  }, ExtArgs["result"]["insurance"]>

  export type InsuranceSelectScalar = {
    id?: boolean
    name?: boolean
    type?: boolean
    premium?: boolean
    insured_value?: boolean
    start_date?: boolean
    end_date?: boolean
  }

  export type InsuranceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "type" | "premium" | "insured_value" | "start_date" | "end_date", ExtArgs["result"]["insurance"]>
  export type InsuranceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulations?: boolean | Insurance$simulationsArgs<ExtArgs>
    _count?: boolean | InsuranceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InsuranceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type InsuranceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $InsurancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Insurance"
    objects: {
      simulations: Prisma.$Insurance_SimulationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      type: $Enums.InsuranceType
      premium: Prisma.Decimal
      insured_value: Prisma.Decimal
      start_date: Date
      end_date: Date | null
    }, ExtArgs["result"]["insurance"]>
    composites: {}
  }

  type InsuranceGetPayload<S extends boolean | null | undefined | InsuranceDefaultArgs> = $Result.GetResult<Prisma.$InsurancePayload, S>

  type InsuranceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InsuranceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InsuranceCountAggregateInputType | true
    }

  export interface InsuranceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Insurance'], meta: { name: 'Insurance' } }
    /**
     * Find zero or one Insurance that matches the filter.
     * @param {InsuranceFindUniqueArgs} args - Arguments to find a Insurance
     * @example
     * // Get one Insurance
     * const insurance = await prisma.insurance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InsuranceFindUniqueArgs>(args: SelectSubset<T, InsuranceFindUniqueArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Insurance that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InsuranceFindUniqueOrThrowArgs} args - Arguments to find a Insurance
     * @example
     * // Get one Insurance
     * const insurance = await prisma.insurance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InsuranceFindUniqueOrThrowArgs>(args: SelectSubset<T, InsuranceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Insurance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceFindFirstArgs} args - Arguments to find a Insurance
     * @example
     * // Get one Insurance
     * const insurance = await prisma.insurance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InsuranceFindFirstArgs>(args?: SelectSubset<T, InsuranceFindFirstArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Insurance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceFindFirstOrThrowArgs} args - Arguments to find a Insurance
     * @example
     * // Get one Insurance
     * const insurance = await prisma.insurance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InsuranceFindFirstOrThrowArgs>(args?: SelectSubset<T, InsuranceFindFirstOrThrowArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Insurances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Insurances
     * const insurances = await prisma.insurance.findMany()
     * 
     * // Get first 10 Insurances
     * const insurances = await prisma.insurance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const insuranceWithIdOnly = await prisma.insurance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InsuranceFindManyArgs>(args?: SelectSubset<T, InsuranceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Insurance.
     * @param {InsuranceCreateArgs} args - Arguments to create a Insurance.
     * @example
     * // Create one Insurance
     * const Insurance = await prisma.insurance.create({
     *   data: {
     *     // ... data to create a Insurance
     *   }
     * })
     * 
     */
    create<T extends InsuranceCreateArgs>(args: SelectSubset<T, InsuranceCreateArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Insurances.
     * @param {InsuranceCreateManyArgs} args - Arguments to create many Insurances.
     * @example
     * // Create many Insurances
     * const insurance = await prisma.insurance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InsuranceCreateManyArgs>(args?: SelectSubset<T, InsuranceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Insurances and returns the data saved in the database.
     * @param {InsuranceCreateManyAndReturnArgs} args - Arguments to create many Insurances.
     * @example
     * // Create many Insurances
     * const insurance = await prisma.insurance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Insurances and only return the `id`
     * const insuranceWithIdOnly = await prisma.insurance.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InsuranceCreateManyAndReturnArgs>(args?: SelectSubset<T, InsuranceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Insurance.
     * @param {InsuranceDeleteArgs} args - Arguments to delete one Insurance.
     * @example
     * // Delete one Insurance
     * const Insurance = await prisma.insurance.delete({
     *   where: {
     *     // ... filter to delete one Insurance
     *   }
     * })
     * 
     */
    delete<T extends InsuranceDeleteArgs>(args: SelectSubset<T, InsuranceDeleteArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Insurance.
     * @param {InsuranceUpdateArgs} args - Arguments to update one Insurance.
     * @example
     * // Update one Insurance
     * const insurance = await prisma.insurance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InsuranceUpdateArgs>(args: SelectSubset<T, InsuranceUpdateArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Insurances.
     * @param {InsuranceDeleteManyArgs} args - Arguments to filter Insurances to delete.
     * @example
     * // Delete a few Insurances
     * const { count } = await prisma.insurance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InsuranceDeleteManyArgs>(args?: SelectSubset<T, InsuranceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Insurances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Insurances
     * const insurance = await prisma.insurance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InsuranceUpdateManyArgs>(args: SelectSubset<T, InsuranceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Insurances and returns the data updated in the database.
     * @param {InsuranceUpdateManyAndReturnArgs} args - Arguments to update many Insurances.
     * @example
     * // Update many Insurances
     * const insurance = await prisma.insurance.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Insurances and only return the `id`
     * const insuranceWithIdOnly = await prisma.insurance.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InsuranceUpdateManyAndReturnArgs>(args: SelectSubset<T, InsuranceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Insurance.
     * @param {InsuranceUpsertArgs} args - Arguments to update or create a Insurance.
     * @example
     * // Update or create a Insurance
     * const insurance = await prisma.insurance.upsert({
     *   create: {
     *     // ... data to create a Insurance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Insurance we want to update
     *   }
     * })
     */
    upsert<T extends InsuranceUpsertArgs>(args: SelectSubset<T, InsuranceUpsertArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Insurances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceCountArgs} args - Arguments to filter Insurances to count.
     * @example
     * // Count the number of Insurances
     * const count = await prisma.insurance.count({
     *   where: {
     *     // ... the filter for the Insurances we want to count
     *   }
     * })
    **/
    count<T extends InsuranceCountArgs>(
      args?: Subset<T, InsuranceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InsuranceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Insurance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InsuranceAggregateArgs>(args: Subset<T, InsuranceAggregateArgs>): Prisma.PrismaPromise<GetInsuranceAggregateType<T>>

    /**
     * Group by Insurance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InsuranceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InsuranceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InsuranceGroupByArgs['orderBy'] }
        : { orderBy?: InsuranceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InsuranceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInsuranceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Insurance model
   */
  readonly fields: InsuranceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Insurance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InsuranceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulations<T extends Insurance$simulationsArgs<ExtArgs> = {}>(args?: Subset<T, Insurance$simulationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Insurance model
   */
  interface InsuranceFieldRefs {
    readonly id: FieldRef<"Insurance", 'Int'>
    readonly name: FieldRef<"Insurance", 'String'>
    readonly type: FieldRef<"Insurance", 'InsuranceType'>
    readonly premium: FieldRef<"Insurance", 'Decimal'>
    readonly insured_value: FieldRef<"Insurance", 'Decimal'>
    readonly start_date: FieldRef<"Insurance", 'DateTime'>
    readonly end_date: FieldRef<"Insurance", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Insurance findUnique
   */
  export type InsuranceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * Filter, which Insurance to fetch.
     */
    where: InsuranceWhereUniqueInput
  }

  /**
   * Insurance findUniqueOrThrow
   */
  export type InsuranceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * Filter, which Insurance to fetch.
     */
    where: InsuranceWhereUniqueInput
  }

  /**
   * Insurance findFirst
   */
  export type InsuranceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * Filter, which Insurance to fetch.
     */
    where?: InsuranceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurances to fetch.
     */
    orderBy?: InsuranceOrderByWithRelationInput | InsuranceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Insurances.
     */
    cursor?: InsuranceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Insurances.
     */
    distinct?: InsuranceScalarFieldEnum | InsuranceScalarFieldEnum[]
  }

  /**
   * Insurance findFirstOrThrow
   */
  export type InsuranceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * Filter, which Insurance to fetch.
     */
    where?: InsuranceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurances to fetch.
     */
    orderBy?: InsuranceOrderByWithRelationInput | InsuranceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Insurances.
     */
    cursor?: InsuranceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Insurances.
     */
    distinct?: InsuranceScalarFieldEnum | InsuranceScalarFieldEnum[]
  }

  /**
   * Insurance findMany
   */
  export type InsuranceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * Filter, which Insurances to fetch.
     */
    where?: InsuranceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurances to fetch.
     */
    orderBy?: InsuranceOrderByWithRelationInput | InsuranceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Insurances.
     */
    cursor?: InsuranceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurances.
     */
    skip?: number
    distinct?: InsuranceScalarFieldEnum | InsuranceScalarFieldEnum[]
  }

  /**
   * Insurance create
   */
  export type InsuranceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * The data needed to create a Insurance.
     */
    data: XOR<InsuranceCreateInput, InsuranceUncheckedCreateInput>
  }

  /**
   * Insurance createMany
   */
  export type InsuranceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Insurances.
     */
    data: InsuranceCreateManyInput | InsuranceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Insurance createManyAndReturn
   */
  export type InsuranceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * The data used to create many Insurances.
     */
    data: InsuranceCreateManyInput | InsuranceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Insurance update
   */
  export type InsuranceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * The data needed to update a Insurance.
     */
    data: XOR<InsuranceUpdateInput, InsuranceUncheckedUpdateInput>
    /**
     * Choose, which Insurance to update.
     */
    where: InsuranceWhereUniqueInput
  }

  /**
   * Insurance updateMany
   */
  export type InsuranceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Insurances.
     */
    data: XOR<InsuranceUpdateManyMutationInput, InsuranceUncheckedUpdateManyInput>
    /**
     * Filter which Insurances to update
     */
    where?: InsuranceWhereInput
    /**
     * Limit how many Insurances to update.
     */
    limit?: number
  }

  /**
   * Insurance updateManyAndReturn
   */
  export type InsuranceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * The data used to update Insurances.
     */
    data: XOR<InsuranceUpdateManyMutationInput, InsuranceUncheckedUpdateManyInput>
    /**
     * Filter which Insurances to update
     */
    where?: InsuranceWhereInput
    /**
     * Limit how many Insurances to update.
     */
    limit?: number
  }

  /**
   * Insurance upsert
   */
  export type InsuranceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * The filter to search for the Insurance to update in case it exists.
     */
    where: InsuranceWhereUniqueInput
    /**
     * In case the Insurance found by the `where` argument doesn't exist, create a new Insurance with this data.
     */
    create: XOR<InsuranceCreateInput, InsuranceUncheckedCreateInput>
    /**
     * In case the Insurance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InsuranceUpdateInput, InsuranceUncheckedUpdateInput>
  }

  /**
   * Insurance delete
   */
  export type InsuranceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
    /**
     * Filter which Insurance to delete.
     */
    where: InsuranceWhereUniqueInput
  }

  /**
   * Insurance deleteMany
   */
  export type InsuranceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Insurances to delete
     */
    where?: InsuranceWhereInput
    /**
     * Limit how many Insurances to delete.
     */
    limit?: number
  }

  /**
   * Insurance.simulations
   */
  export type Insurance$simulationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    where?: Insurance_SimulationWhereInput
    orderBy?: Insurance_SimulationOrderByWithRelationInput | Insurance_SimulationOrderByWithRelationInput[]
    cursor?: Insurance_SimulationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Insurance_SimulationScalarFieldEnum | Insurance_SimulationScalarFieldEnum[]
  }

  /**
   * Insurance without action
   */
  export type InsuranceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance
     */
    select?: InsuranceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance
     */
    omit?: InsuranceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InsuranceInclude<ExtArgs> | null
  }


  /**
   * Model Insurance_Simulation
   */

  export type AggregateInsurance_Simulation = {
    _count: Insurance_SimulationCountAggregateOutputType | null
    _avg: Insurance_SimulationAvgAggregateOutputType | null
    _sum: Insurance_SimulationSumAggregateOutputType | null
    _min: Insurance_SimulationMinAggregateOutputType | null
    _max: Insurance_SimulationMaxAggregateOutputType | null
  }

  export type Insurance_SimulationAvgAggregateOutputType = {
    simulationId: number | null
    insuranceId: number | null
  }

  export type Insurance_SimulationSumAggregateOutputType = {
    simulationId: number | null
    insuranceId: number | null
  }

  export type Insurance_SimulationMinAggregateOutputType = {
    simulationId: number | null
    insuranceId: number | null
  }

  export type Insurance_SimulationMaxAggregateOutputType = {
    simulationId: number | null
    insuranceId: number | null
  }

  export type Insurance_SimulationCountAggregateOutputType = {
    simulationId: number
    insuranceId: number
    _all: number
  }


  export type Insurance_SimulationAvgAggregateInputType = {
    simulationId?: true
    insuranceId?: true
  }

  export type Insurance_SimulationSumAggregateInputType = {
    simulationId?: true
    insuranceId?: true
  }

  export type Insurance_SimulationMinAggregateInputType = {
    simulationId?: true
    insuranceId?: true
  }

  export type Insurance_SimulationMaxAggregateInputType = {
    simulationId?: true
    insuranceId?: true
  }

  export type Insurance_SimulationCountAggregateInputType = {
    simulationId?: true
    insuranceId?: true
    _all?: true
  }

  export type Insurance_SimulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Insurance_Simulation to aggregate.
     */
    where?: Insurance_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurance_Simulations to fetch.
     */
    orderBy?: Insurance_SimulationOrderByWithRelationInput | Insurance_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Insurance_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurance_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurance_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Insurance_Simulations
    **/
    _count?: true | Insurance_SimulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Insurance_SimulationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Insurance_SimulationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Insurance_SimulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Insurance_SimulationMaxAggregateInputType
  }

  export type GetInsurance_SimulationAggregateType<T extends Insurance_SimulationAggregateArgs> = {
        [P in keyof T & keyof AggregateInsurance_Simulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInsurance_Simulation[P]>
      : GetScalarType<T[P], AggregateInsurance_Simulation[P]>
  }




  export type Insurance_SimulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Insurance_SimulationWhereInput
    orderBy?: Insurance_SimulationOrderByWithAggregationInput | Insurance_SimulationOrderByWithAggregationInput[]
    by: Insurance_SimulationScalarFieldEnum[] | Insurance_SimulationScalarFieldEnum
    having?: Insurance_SimulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Insurance_SimulationCountAggregateInputType | true
    _avg?: Insurance_SimulationAvgAggregateInputType
    _sum?: Insurance_SimulationSumAggregateInputType
    _min?: Insurance_SimulationMinAggregateInputType
    _max?: Insurance_SimulationMaxAggregateInputType
  }

  export type Insurance_SimulationGroupByOutputType = {
    simulationId: number
    insuranceId: number
    _count: Insurance_SimulationCountAggregateOutputType | null
    _avg: Insurance_SimulationAvgAggregateOutputType | null
    _sum: Insurance_SimulationSumAggregateOutputType | null
    _min: Insurance_SimulationMinAggregateOutputType | null
    _max: Insurance_SimulationMaxAggregateOutputType | null
  }

  type GetInsurance_SimulationGroupByPayload<T extends Insurance_SimulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Insurance_SimulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Insurance_SimulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Insurance_SimulationGroupByOutputType[P]>
            : GetScalarType<T[P], Insurance_SimulationGroupByOutputType[P]>
        }
      >
    >


  export type Insurance_SimulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    insuranceId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    insurance?: boolean | InsuranceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["insurance_Simulation"]>

  export type Insurance_SimulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    insuranceId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    insurance?: boolean | InsuranceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["insurance_Simulation"]>

  export type Insurance_SimulationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    insuranceId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    insurance?: boolean | InsuranceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["insurance_Simulation"]>

  export type Insurance_SimulationSelectScalar = {
    simulationId?: boolean
    insuranceId?: boolean
  }

  export type Insurance_SimulationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"simulationId" | "insuranceId", ExtArgs["result"]["insurance_Simulation"]>
  export type Insurance_SimulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    insurance?: boolean | InsuranceDefaultArgs<ExtArgs>
  }
  export type Insurance_SimulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    insurance?: boolean | InsuranceDefaultArgs<ExtArgs>
  }
  export type Insurance_SimulationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    insurance?: boolean | InsuranceDefaultArgs<ExtArgs>
  }

  export type $Insurance_SimulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Insurance_Simulation"
    objects: {
      simulation: Prisma.$SimulationPayload<ExtArgs>
      insurance: Prisma.$InsurancePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      simulationId: number
      insuranceId: number
    }, ExtArgs["result"]["insurance_Simulation"]>
    composites: {}
  }

  type Insurance_SimulationGetPayload<S extends boolean | null | undefined | Insurance_SimulationDefaultArgs> = $Result.GetResult<Prisma.$Insurance_SimulationPayload, S>

  type Insurance_SimulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Insurance_SimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Insurance_SimulationCountAggregateInputType | true
    }

  export interface Insurance_SimulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Insurance_Simulation'], meta: { name: 'Insurance_Simulation' } }
    /**
     * Find zero or one Insurance_Simulation that matches the filter.
     * @param {Insurance_SimulationFindUniqueArgs} args - Arguments to find a Insurance_Simulation
     * @example
     * // Get one Insurance_Simulation
     * const insurance_Simulation = await prisma.insurance_Simulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Insurance_SimulationFindUniqueArgs>(args: SelectSubset<T, Insurance_SimulationFindUniqueArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Insurance_Simulation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Insurance_SimulationFindUniqueOrThrowArgs} args - Arguments to find a Insurance_Simulation
     * @example
     * // Get one Insurance_Simulation
     * const insurance_Simulation = await prisma.insurance_Simulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Insurance_SimulationFindUniqueOrThrowArgs>(args: SelectSubset<T, Insurance_SimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Insurance_Simulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationFindFirstArgs} args - Arguments to find a Insurance_Simulation
     * @example
     * // Get one Insurance_Simulation
     * const insurance_Simulation = await prisma.insurance_Simulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Insurance_SimulationFindFirstArgs>(args?: SelectSubset<T, Insurance_SimulationFindFirstArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Insurance_Simulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationFindFirstOrThrowArgs} args - Arguments to find a Insurance_Simulation
     * @example
     * // Get one Insurance_Simulation
     * const insurance_Simulation = await prisma.insurance_Simulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Insurance_SimulationFindFirstOrThrowArgs>(args?: SelectSubset<T, Insurance_SimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Insurance_Simulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Insurance_Simulations
     * const insurance_Simulations = await prisma.insurance_Simulation.findMany()
     * 
     * // Get first 10 Insurance_Simulations
     * const insurance_Simulations = await prisma.insurance_Simulation.findMany({ take: 10 })
     * 
     * // Only select the `simulationId`
     * const insurance_SimulationWithSimulationIdOnly = await prisma.insurance_Simulation.findMany({ select: { simulationId: true } })
     * 
     */
    findMany<T extends Insurance_SimulationFindManyArgs>(args?: SelectSubset<T, Insurance_SimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Insurance_Simulation.
     * @param {Insurance_SimulationCreateArgs} args - Arguments to create a Insurance_Simulation.
     * @example
     * // Create one Insurance_Simulation
     * const Insurance_Simulation = await prisma.insurance_Simulation.create({
     *   data: {
     *     // ... data to create a Insurance_Simulation
     *   }
     * })
     * 
     */
    create<T extends Insurance_SimulationCreateArgs>(args: SelectSubset<T, Insurance_SimulationCreateArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Insurance_Simulations.
     * @param {Insurance_SimulationCreateManyArgs} args - Arguments to create many Insurance_Simulations.
     * @example
     * // Create many Insurance_Simulations
     * const insurance_Simulation = await prisma.insurance_Simulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Insurance_SimulationCreateManyArgs>(args?: SelectSubset<T, Insurance_SimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Insurance_Simulations and returns the data saved in the database.
     * @param {Insurance_SimulationCreateManyAndReturnArgs} args - Arguments to create many Insurance_Simulations.
     * @example
     * // Create many Insurance_Simulations
     * const insurance_Simulation = await prisma.insurance_Simulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Insurance_Simulations and only return the `simulationId`
     * const insurance_SimulationWithSimulationIdOnly = await prisma.insurance_Simulation.createManyAndReturn({
     *   select: { simulationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends Insurance_SimulationCreateManyAndReturnArgs>(args?: SelectSubset<T, Insurance_SimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Insurance_Simulation.
     * @param {Insurance_SimulationDeleteArgs} args - Arguments to delete one Insurance_Simulation.
     * @example
     * // Delete one Insurance_Simulation
     * const Insurance_Simulation = await prisma.insurance_Simulation.delete({
     *   where: {
     *     // ... filter to delete one Insurance_Simulation
     *   }
     * })
     * 
     */
    delete<T extends Insurance_SimulationDeleteArgs>(args: SelectSubset<T, Insurance_SimulationDeleteArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Insurance_Simulation.
     * @param {Insurance_SimulationUpdateArgs} args - Arguments to update one Insurance_Simulation.
     * @example
     * // Update one Insurance_Simulation
     * const insurance_Simulation = await prisma.insurance_Simulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Insurance_SimulationUpdateArgs>(args: SelectSubset<T, Insurance_SimulationUpdateArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Insurance_Simulations.
     * @param {Insurance_SimulationDeleteManyArgs} args - Arguments to filter Insurance_Simulations to delete.
     * @example
     * // Delete a few Insurance_Simulations
     * const { count } = await prisma.insurance_Simulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Insurance_SimulationDeleteManyArgs>(args?: SelectSubset<T, Insurance_SimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Insurance_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Insurance_Simulations
     * const insurance_Simulation = await prisma.insurance_Simulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Insurance_SimulationUpdateManyArgs>(args: SelectSubset<T, Insurance_SimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Insurance_Simulations and returns the data updated in the database.
     * @param {Insurance_SimulationUpdateManyAndReturnArgs} args - Arguments to update many Insurance_Simulations.
     * @example
     * // Update many Insurance_Simulations
     * const insurance_Simulation = await prisma.insurance_Simulation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Insurance_Simulations and only return the `simulationId`
     * const insurance_SimulationWithSimulationIdOnly = await prisma.insurance_Simulation.updateManyAndReturn({
     *   select: { simulationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends Insurance_SimulationUpdateManyAndReturnArgs>(args: SelectSubset<T, Insurance_SimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Insurance_Simulation.
     * @param {Insurance_SimulationUpsertArgs} args - Arguments to update or create a Insurance_Simulation.
     * @example
     * // Update or create a Insurance_Simulation
     * const insurance_Simulation = await prisma.insurance_Simulation.upsert({
     *   create: {
     *     // ... data to create a Insurance_Simulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Insurance_Simulation we want to update
     *   }
     * })
     */
    upsert<T extends Insurance_SimulationUpsertArgs>(args: SelectSubset<T, Insurance_SimulationUpsertArgs<ExtArgs>>): Prisma__Insurance_SimulationClient<$Result.GetResult<Prisma.$Insurance_SimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Insurance_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationCountArgs} args - Arguments to filter Insurance_Simulations to count.
     * @example
     * // Count the number of Insurance_Simulations
     * const count = await prisma.insurance_Simulation.count({
     *   where: {
     *     // ... the filter for the Insurance_Simulations we want to count
     *   }
     * })
    **/
    count<T extends Insurance_SimulationCountArgs>(
      args?: Subset<T, Insurance_SimulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Insurance_SimulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Insurance_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Insurance_SimulationAggregateArgs>(args: Subset<T, Insurance_SimulationAggregateArgs>): Prisma.PrismaPromise<GetInsurance_SimulationAggregateType<T>>

    /**
     * Group by Insurance_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Insurance_SimulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Insurance_SimulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Insurance_SimulationGroupByArgs['orderBy'] }
        : { orderBy?: Insurance_SimulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Insurance_SimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInsurance_SimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Insurance_Simulation model
   */
  readonly fields: Insurance_SimulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Insurance_Simulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Insurance_SimulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulation<T extends SimulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SimulationDefaultArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    insurance<T extends InsuranceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InsuranceDefaultArgs<ExtArgs>>): Prisma__InsuranceClient<$Result.GetResult<Prisma.$InsurancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Insurance_Simulation model
   */
  interface Insurance_SimulationFieldRefs {
    readonly simulationId: FieldRef<"Insurance_Simulation", 'Int'>
    readonly insuranceId: FieldRef<"Insurance_Simulation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Insurance_Simulation findUnique
   */
  export type Insurance_SimulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Insurance_Simulation to fetch.
     */
    where: Insurance_SimulationWhereUniqueInput
  }

  /**
   * Insurance_Simulation findUniqueOrThrow
   */
  export type Insurance_SimulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Insurance_Simulation to fetch.
     */
    where: Insurance_SimulationWhereUniqueInput
  }

  /**
   * Insurance_Simulation findFirst
   */
  export type Insurance_SimulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Insurance_Simulation to fetch.
     */
    where?: Insurance_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurance_Simulations to fetch.
     */
    orderBy?: Insurance_SimulationOrderByWithRelationInput | Insurance_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Insurance_Simulations.
     */
    cursor?: Insurance_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurance_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurance_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Insurance_Simulations.
     */
    distinct?: Insurance_SimulationScalarFieldEnum | Insurance_SimulationScalarFieldEnum[]
  }

  /**
   * Insurance_Simulation findFirstOrThrow
   */
  export type Insurance_SimulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Insurance_Simulation to fetch.
     */
    where?: Insurance_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurance_Simulations to fetch.
     */
    orderBy?: Insurance_SimulationOrderByWithRelationInput | Insurance_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Insurance_Simulations.
     */
    cursor?: Insurance_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurance_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurance_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Insurance_Simulations.
     */
    distinct?: Insurance_SimulationScalarFieldEnum | Insurance_SimulationScalarFieldEnum[]
  }

  /**
   * Insurance_Simulation findMany
   */
  export type Insurance_SimulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Insurance_Simulations to fetch.
     */
    where?: Insurance_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Insurance_Simulations to fetch.
     */
    orderBy?: Insurance_SimulationOrderByWithRelationInput | Insurance_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Insurance_Simulations.
     */
    cursor?: Insurance_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Insurance_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Insurance_Simulations.
     */
    skip?: number
    distinct?: Insurance_SimulationScalarFieldEnum | Insurance_SimulationScalarFieldEnum[]
  }

  /**
   * Insurance_Simulation create
   */
  export type Insurance_SimulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to create a Insurance_Simulation.
     */
    data: XOR<Insurance_SimulationCreateInput, Insurance_SimulationUncheckedCreateInput>
  }

  /**
   * Insurance_Simulation createMany
   */
  export type Insurance_SimulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Insurance_Simulations.
     */
    data: Insurance_SimulationCreateManyInput | Insurance_SimulationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Insurance_Simulation createManyAndReturn
   */
  export type Insurance_SimulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * The data used to create many Insurance_Simulations.
     */
    data: Insurance_SimulationCreateManyInput | Insurance_SimulationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Insurance_Simulation update
   */
  export type Insurance_SimulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to update a Insurance_Simulation.
     */
    data: XOR<Insurance_SimulationUpdateInput, Insurance_SimulationUncheckedUpdateInput>
    /**
     * Choose, which Insurance_Simulation to update.
     */
    where: Insurance_SimulationWhereUniqueInput
  }

  /**
   * Insurance_Simulation updateMany
   */
  export type Insurance_SimulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Insurance_Simulations.
     */
    data: XOR<Insurance_SimulationUpdateManyMutationInput, Insurance_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Insurance_Simulations to update
     */
    where?: Insurance_SimulationWhereInput
    /**
     * Limit how many Insurance_Simulations to update.
     */
    limit?: number
  }

  /**
   * Insurance_Simulation updateManyAndReturn
   */
  export type Insurance_SimulationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * The data used to update Insurance_Simulations.
     */
    data: XOR<Insurance_SimulationUpdateManyMutationInput, Insurance_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Insurance_Simulations to update
     */
    where?: Insurance_SimulationWhereInput
    /**
     * Limit how many Insurance_Simulations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Insurance_Simulation upsert
   */
  export type Insurance_SimulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * The filter to search for the Insurance_Simulation to update in case it exists.
     */
    where: Insurance_SimulationWhereUniqueInput
    /**
     * In case the Insurance_Simulation found by the `where` argument doesn't exist, create a new Insurance_Simulation with this data.
     */
    create: XOR<Insurance_SimulationCreateInput, Insurance_SimulationUncheckedCreateInput>
    /**
     * In case the Insurance_Simulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Insurance_SimulationUpdateInput, Insurance_SimulationUncheckedUpdateInput>
  }

  /**
   * Insurance_Simulation delete
   */
  export type Insurance_SimulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
    /**
     * Filter which Insurance_Simulation to delete.
     */
    where: Insurance_SimulationWhereUniqueInput
  }

  /**
   * Insurance_Simulation deleteMany
   */
  export type Insurance_SimulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Insurance_Simulations to delete
     */
    where?: Insurance_SimulationWhereInput
    /**
     * Limit how many Insurance_Simulations to delete.
     */
    limit?: number
  }

  /**
   * Insurance_Simulation without action
   */
  export type Insurance_SimulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Insurance_Simulation
     */
    select?: Insurance_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Insurance_Simulation
     */
    omit?: Insurance_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Insurance_SimulationInclude<ExtArgs> | null
  }


  /**
   * Model Transaction_Simulation
   */

  export type AggregateTransaction_Simulation = {
    _count: Transaction_SimulationCountAggregateOutputType | null
    _avg: Transaction_SimulationAvgAggregateOutputType | null
    _sum: Transaction_SimulationSumAggregateOutputType | null
    _min: Transaction_SimulationMinAggregateOutputType | null
    _max: Transaction_SimulationMaxAggregateOutputType | null
  }

  export type Transaction_SimulationAvgAggregateOutputType = {
    simulationId: number | null
    transactionId: number | null
  }

  export type Transaction_SimulationSumAggregateOutputType = {
    simulationId: number | null
    transactionId: number | null
  }

  export type Transaction_SimulationMinAggregateOutputType = {
    simulationId: number | null
    transactionId: number | null
  }

  export type Transaction_SimulationMaxAggregateOutputType = {
    simulationId: number | null
    transactionId: number | null
  }

  export type Transaction_SimulationCountAggregateOutputType = {
    simulationId: number
    transactionId: number
    _all: number
  }


  export type Transaction_SimulationAvgAggregateInputType = {
    simulationId?: true
    transactionId?: true
  }

  export type Transaction_SimulationSumAggregateInputType = {
    simulationId?: true
    transactionId?: true
  }

  export type Transaction_SimulationMinAggregateInputType = {
    simulationId?: true
    transactionId?: true
  }

  export type Transaction_SimulationMaxAggregateInputType = {
    simulationId?: true
    transactionId?: true
  }

  export type Transaction_SimulationCountAggregateInputType = {
    simulationId?: true
    transactionId?: true
    _all?: true
  }

  export type Transaction_SimulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction_Simulation to aggregate.
     */
    where?: Transaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transaction_Simulations to fetch.
     */
    orderBy?: Transaction_SimulationOrderByWithRelationInput | Transaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Transaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transaction_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Transaction_Simulations
    **/
    _count?: true | Transaction_SimulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Transaction_SimulationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Transaction_SimulationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Transaction_SimulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Transaction_SimulationMaxAggregateInputType
  }

  export type GetTransaction_SimulationAggregateType<T extends Transaction_SimulationAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaction_Simulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaction_Simulation[P]>
      : GetScalarType<T[P], AggregateTransaction_Simulation[P]>
  }




  export type Transaction_SimulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Transaction_SimulationWhereInput
    orderBy?: Transaction_SimulationOrderByWithAggregationInput | Transaction_SimulationOrderByWithAggregationInput[]
    by: Transaction_SimulationScalarFieldEnum[] | Transaction_SimulationScalarFieldEnum
    having?: Transaction_SimulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Transaction_SimulationCountAggregateInputType | true
    _avg?: Transaction_SimulationAvgAggregateInputType
    _sum?: Transaction_SimulationSumAggregateInputType
    _min?: Transaction_SimulationMinAggregateInputType
    _max?: Transaction_SimulationMaxAggregateInputType
  }

  export type Transaction_SimulationGroupByOutputType = {
    simulationId: number
    transactionId: number
    _count: Transaction_SimulationCountAggregateOutputType | null
    _avg: Transaction_SimulationAvgAggregateOutputType | null
    _sum: Transaction_SimulationSumAggregateOutputType | null
    _min: Transaction_SimulationMinAggregateOutputType | null
    _max: Transaction_SimulationMaxAggregateOutputType | null
  }

  type GetTransaction_SimulationGroupByPayload<T extends Transaction_SimulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Transaction_SimulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Transaction_SimulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Transaction_SimulationGroupByOutputType[P]>
            : GetScalarType<T[P], Transaction_SimulationGroupByOutputType[P]>
        }
      >
    >


  export type Transaction_SimulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    transactionId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction_Simulation"]>

  export type Transaction_SimulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    transactionId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction_Simulation"]>

  export type Transaction_SimulationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    transactionId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction_Simulation"]>

  export type Transaction_SimulationSelectScalar = {
    simulationId?: boolean
    transactionId?: boolean
  }

  export type Transaction_SimulationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"simulationId" | "transactionId", ExtArgs["result"]["transaction_Simulation"]>
  export type Transaction_SimulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type Transaction_SimulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }
  export type Transaction_SimulationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    transaction?: boolean | TransactionDefaultArgs<ExtArgs>
  }

  export type $Transaction_SimulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Transaction_Simulation"
    objects: {
      simulation: Prisma.$SimulationPayload<ExtArgs>
      transaction: Prisma.$TransactionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      simulationId: number
      transactionId: number
    }, ExtArgs["result"]["transaction_Simulation"]>
    composites: {}
  }

  type Transaction_SimulationGetPayload<S extends boolean | null | undefined | Transaction_SimulationDefaultArgs> = $Result.GetResult<Prisma.$Transaction_SimulationPayload, S>

  type Transaction_SimulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Transaction_SimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Transaction_SimulationCountAggregateInputType | true
    }

  export interface Transaction_SimulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Transaction_Simulation'], meta: { name: 'Transaction_Simulation' } }
    /**
     * Find zero or one Transaction_Simulation that matches the filter.
     * @param {Transaction_SimulationFindUniqueArgs} args - Arguments to find a Transaction_Simulation
     * @example
     * // Get one Transaction_Simulation
     * const transaction_Simulation = await prisma.transaction_Simulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Transaction_SimulationFindUniqueArgs>(args: SelectSubset<T, Transaction_SimulationFindUniqueArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaction_Simulation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Transaction_SimulationFindUniqueOrThrowArgs} args - Arguments to find a Transaction_Simulation
     * @example
     * // Get one Transaction_Simulation
     * const transaction_Simulation = await prisma.transaction_Simulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Transaction_SimulationFindUniqueOrThrowArgs>(args: SelectSubset<T, Transaction_SimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction_Simulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationFindFirstArgs} args - Arguments to find a Transaction_Simulation
     * @example
     * // Get one Transaction_Simulation
     * const transaction_Simulation = await prisma.transaction_Simulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Transaction_SimulationFindFirstArgs>(args?: SelectSubset<T, Transaction_SimulationFindFirstArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction_Simulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationFindFirstOrThrowArgs} args - Arguments to find a Transaction_Simulation
     * @example
     * // Get one Transaction_Simulation
     * const transaction_Simulation = await prisma.transaction_Simulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Transaction_SimulationFindFirstOrThrowArgs>(args?: SelectSubset<T, Transaction_SimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transaction_Simulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transaction_Simulations
     * const transaction_Simulations = await prisma.transaction_Simulation.findMany()
     * 
     * // Get first 10 Transaction_Simulations
     * const transaction_Simulations = await prisma.transaction_Simulation.findMany({ take: 10 })
     * 
     * // Only select the `simulationId`
     * const transaction_SimulationWithSimulationIdOnly = await prisma.transaction_Simulation.findMany({ select: { simulationId: true } })
     * 
     */
    findMany<T extends Transaction_SimulationFindManyArgs>(args?: SelectSubset<T, Transaction_SimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaction_Simulation.
     * @param {Transaction_SimulationCreateArgs} args - Arguments to create a Transaction_Simulation.
     * @example
     * // Create one Transaction_Simulation
     * const Transaction_Simulation = await prisma.transaction_Simulation.create({
     *   data: {
     *     // ... data to create a Transaction_Simulation
     *   }
     * })
     * 
     */
    create<T extends Transaction_SimulationCreateArgs>(args: SelectSubset<T, Transaction_SimulationCreateArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transaction_Simulations.
     * @param {Transaction_SimulationCreateManyArgs} args - Arguments to create many Transaction_Simulations.
     * @example
     * // Create many Transaction_Simulations
     * const transaction_Simulation = await prisma.transaction_Simulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Transaction_SimulationCreateManyArgs>(args?: SelectSubset<T, Transaction_SimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Transaction_Simulations and returns the data saved in the database.
     * @param {Transaction_SimulationCreateManyAndReturnArgs} args - Arguments to create many Transaction_Simulations.
     * @example
     * // Create many Transaction_Simulations
     * const transaction_Simulation = await prisma.transaction_Simulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Transaction_Simulations and only return the `simulationId`
     * const transaction_SimulationWithSimulationIdOnly = await prisma.transaction_Simulation.createManyAndReturn({
     *   select: { simulationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends Transaction_SimulationCreateManyAndReturnArgs>(args?: SelectSubset<T, Transaction_SimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Transaction_Simulation.
     * @param {Transaction_SimulationDeleteArgs} args - Arguments to delete one Transaction_Simulation.
     * @example
     * // Delete one Transaction_Simulation
     * const Transaction_Simulation = await prisma.transaction_Simulation.delete({
     *   where: {
     *     // ... filter to delete one Transaction_Simulation
     *   }
     * })
     * 
     */
    delete<T extends Transaction_SimulationDeleteArgs>(args: SelectSubset<T, Transaction_SimulationDeleteArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaction_Simulation.
     * @param {Transaction_SimulationUpdateArgs} args - Arguments to update one Transaction_Simulation.
     * @example
     * // Update one Transaction_Simulation
     * const transaction_Simulation = await prisma.transaction_Simulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Transaction_SimulationUpdateArgs>(args: SelectSubset<T, Transaction_SimulationUpdateArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transaction_Simulations.
     * @param {Transaction_SimulationDeleteManyArgs} args - Arguments to filter Transaction_Simulations to delete.
     * @example
     * // Delete a few Transaction_Simulations
     * const { count } = await prisma.transaction_Simulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Transaction_SimulationDeleteManyArgs>(args?: SelectSubset<T, Transaction_SimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transaction_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transaction_Simulations
     * const transaction_Simulation = await prisma.transaction_Simulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Transaction_SimulationUpdateManyArgs>(args: SelectSubset<T, Transaction_SimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transaction_Simulations and returns the data updated in the database.
     * @param {Transaction_SimulationUpdateManyAndReturnArgs} args - Arguments to update many Transaction_Simulations.
     * @example
     * // Update many Transaction_Simulations
     * const transaction_Simulation = await prisma.transaction_Simulation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Transaction_Simulations and only return the `simulationId`
     * const transaction_SimulationWithSimulationIdOnly = await prisma.transaction_Simulation.updateManyAndReturn({
     *   select: { simulationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends Transaction_SimulationUpdateManyAndReturnArgs>(args: SelectSubset<T, Transaction_SimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Transaction_Simulation.
     * @param {Transaction_SimulationUpsertArgs} args - Arguments to update or create a Transaction_Simulation.
     * @example
     * // Update or create a Transaction_Simulation
     * const transaction_Simulation = await prisma.transaction_Simulation.upsert({
     *   create: {
     *     // ... data to create a Transaction_Simulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaction_Simulation we want to update
     *   }
     * })
     */
    upsert<T extends Transaction_SimulationUpsertArgs>(args: SelectSubset<T, Transaction_SimulationUpsertArgs<ExtArgs>>): Prisma__Transaction_SimulationClient<$Result.GetResult<Prisma.$Transaction_SimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transaction_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationCountArgs} args - Arguments to filter Transaction_Simulations to count.
     * @example
     * // Count the number of Transaction_Simulations
     * const count = await prisma.transaction_Simulation.count({
     *   where: {
     *     // ... the filter for the Transaction_Simulations we want to count
     *   }
     * })
    **/
    count<T extends Transaction_SimulationCountArgs>(
      args?: Subset<T, Transaction_SimulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Transaction_SimulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaction_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Transaction_SimulationAggregateArgs>(args: Subset<T, Transaction_SimulationAggregateArgs>): Prisma.PrismaPromise<GetTransaction_SimulationAggregateType<T>>

    /**
     * Group by Transaction_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Transaction_SimulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Transaction_SimulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Transaction_SimulationGroupByArgs['orderBy'] }
        : { orderBy?: Transaction_SimulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Transaction_SimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransaction_SimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Transaction_Simulation model
   */
  readonly fields: Transaction_SimulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Transaction_Simulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Transaction_SimulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulation<T extends SimulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SimulationDefaultArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transaction<T extends TransactionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionDefaultArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Transaction_Simulation model
   */
  interface Transaction_SimulationFieldRefs {
    readonly simulationId: FieldRef<"Transaction_Simulation", 'Int'>
    readonly transactionId: FieldRef<"Transaction_Simulation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Transaction_Simulation findUnique
   */
  export type Transaction_SimulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Transaction_Simulation to fetch.
     */
    where: Transaction_SimulationWhereUniqueInput
  }

  /**
   * Transaction_Simulation findUniqueOrThrow
   */
  export type Transaction_SimulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Transaction_Simulation to fetch.
     */
    where: Transaction_SimulationWhereUniqueInput
  }

  /**
   * Transaction_Simulation findFirst
   */
  export type Transaction_SimulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Transaction_Simulation to fetch.
     */
    where?: Transaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transaction_Simulations to fetch.
     */
    orderBy?: Transaction_SimulationOrderByWithRelationInput | Transaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transaction_Simulations.
     */
    cursor?: Transaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transaction_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transaction_Simulations.
     */
    distinct?: Transaction_SimulationScalarFieldEnum | Transaction_SimulationScalarFieldEnum[]
  }

  /**
   * Transaction_Simulation findFirstOrThrow
   */
  export type Transaction_SimulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Transaction_Simulation to fetch.
     */
    where?: Transaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transaction_Simulations to fetch.
     */
    orderBy?: Transaction_SimulationOrderByWithRelationInput | Transaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transaction_Simulations.
     */
    cursor?: Transaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transaction_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transaction_Simulations.
     */
    distinct?: Transaction_SimulationScalarFieldEnum | Transaction_SimulationScalarFieldEnum[]
  }

  /**
   * Transaction_Simulation findMany
   */
  export type Transaction_SimulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Transaction_Simulations to fetch.
     */
    where?: Transaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transaction_Simulations to fetch.
     */
    orderBy?: Transaction_SimulationOrderByWithRelationInput | Transaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Transaction_Simulations.
     */
    cursor?: Transaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transaction_Simulations.
     */
    skip?: number
    distinct?: Transaction_SimulationScalarFieldEnum | Transaction_SimulationScalarFieldEnum[]
  }

  /**
   * Transaction_Simulation create
   */
  export type Transaction_SimulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to create a Transaction_Simulation.
     */
    data: XOR<Transaction_SimulationCreateInput, Transaction_SimulationUncheckedCreateInput>
  }

  /**
   * Transaction_Simulation createMany
   */
  export type Transaction_SimulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Transaction_Simulations.
     */
    data: Transaction_SimulationCreateManyInput | Transaction_SimulationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction_Simulation createManyAndReturn
   */
  export type Transaction_SimulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * The data used to create many Transaction_Simulations.
     */
    data: Transaction_SimulationCreateManyInput | Transaction_SimulationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Transaction_Simulation update
   */
  export type Transaction_SimulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to update a Transaction_Simulation.
     */
    data: XOR<Transaction_SimulationUpdateInput, Transaction_SimulationUncheckedUpdateInput>
    /**
     * Choose, which Transaction_Simulation to update.
     */
    where: Transaction_SimulationWhereUniqueInput
  }

  /**
   * Transaction_Simulation updateMany
   */
  export type Transaction_SimulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Transaction_Simulations.
     */
    data: XOR<Transaction_SimulationUpdateManyMutationInput, Transaction_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Transaction_Simulations to update
     */
    where?: Transaction_SimulationWhereInput
    /**
     * Limit how many Transaction_Simulations to update.
     */
    limit?: number
  }

  /**
   * Transaction_Simulation updateManyAndReturn
   */
  export type Transaction_SimulationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * The data used to update Transaction_Simulations.
     */
    data: XOR<Transaction_SimulationUpdateManyMutationInput, Transaction_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Transaction_Simulations to update
     */
    where?: Transaction_SimulationWhereInput
    /**
     * Limit how many Transaction_Simulations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Transaction_Simulation upsert
   */
  export type Transaction_SimulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * The filter to search for the Transaction_Simulation to update in case it exists.
     */
    where: Transaction_SimulationWhereUniqueInput
    /**
     * In case the Transaction_Simulation found by the `where` argument doesn't exist, create a new Transaction_Simulation with this data.
     */
    create: XOR<Transaction_SimulationCreateInput, Transaction_SimulationUncheckedCreateInput>
    /**
     * In case the Transaction_Simulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Transaction_SimulationUpdateInput, Transaction_SimulationUncheckedUpdateInput>
  }

  /**
   * Transaction_Simulation delete
   */
  export type Transaction_SimulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter which Transaction_Simulation to delete.
     */
    where: Transaction_SimulationWhereUniqueInput
  }

  /**
   * Transaction_Simulation deleteMany
   */
  export type Transaction_SimulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction_Simulations to delete
     */
    where?: Transaction_SimulationWhereInput
    /**
     * Limit how many Transaction_Simulations to delete.
     */
    limit?: number
  }

  /**
   * Transaction_Simulation without action
   */
  export type Transaction_SimulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction_Simulation
     */
    select?: Transaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction_Simulation
     */
    omit?: Transaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Transaction_SimulationInclude<ExtArgs> | null
  }


  /**
   * Model LiquidAsset_Simulation
   */

  export type AggregateLiquidAsset_Simulation = {
    _count: LiquidAsset_SimulationCountAggregateOutputType | null
    _avg: LiquidAsset_SimulationAvgAggregateOutputType | null
    _sum: LiquidAsset_SimulationSumAggregateOutputType | null
    _min: LiquidAsset_SimulationMinAggregateOutputType | null
    _max: LiquidAsset_SimulationMaxAggregateOutputType | null
  }

  export type LiquidAsset_SimulationAvgAggregateOutputType = {
    simulationId: number | null
    liquidAssetId: number | null
  }

  export type LiquidAsset_SimulationSumAggregateOutputType = {
    simulationId: number | null
    liquidAssetId: number | null
  }

  export type LiquidAsset_SimulationMinAggregateOutputType = {
    simulationId: number | null
    liquidAssetId: number | null
  }

  export type LiquidAsset_SimulationMaxAggregateOutputType = {
    simulationId: number | null
    liquidAssetId: number | null
  }

  export type LiquidAsset_SimulationCountAggregateOutputType = {
    simulationId: number
    liquidAssetId: number
    _all: number
  }


  export type LiquidAsset_SimulationAvgAggregateInputType = {
    simulationId?: true
    liquidAssetId?: true
  }

  export type LiquidAsset_SimulationSumAggregateInputType = {
    simulationId?: true
    liquidAssetId?: true
  }

  export type LiquidAsset_SimulationMinAggregateInputType = {
    simulationId?: true
    liquidAssetId?: true
  }

  export type LiquidAsset_SimulationMaxAggregateInputType = {
    simulationId?: true
    liquidAssetId?: true
  }

  export type LiquidAsset_SimulationCountAggregateInputType = {
    simulationId?: true
    liquidAssetId?: true
    _all?: true
  }

  export type LiquidAsset_SimulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LiquidAsset_Simulation to aggregate.
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAsset_Simulations to fetch.
     */
    orderBy?: LiquidAsset_SimulationOrderByWithRelationInput | LiquidAsset_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LiquidAsset_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAsset_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAsset_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LiquidAsset_Simulations
    **/
    _count?: true | LiquidAsset_SimulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LiquidAsset_SimulationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LiquidAsset_SimulationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LiquidAsset_SimulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LiquidAsset_SimulationMaxAggregateInputType
  }

  export type GetLiquidAsset_SimulationAggregateType<T extends LiquidAsset_SimulationAggregateArgs> = {
        [P in keyof T & keyof AggregateLiquidAsset_Simulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLiquidAsset_Simulation[P]>
      : GetScalarType<T[P], AggregateLiquidAsset_Simulation[P]>
  }




  export type LiquidAsset_SimulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LiquidAsset_SimulationWhereInput
    orderBy?: LiquidAsset_SimulationOrderByWithAggregationInput | LiquidAsset_SimulationOrderByWithAggregationInput[]
    by: LiquidAsset_SimulationScalarFieldEnum[] | LiquidAsset_SimulationScalarFieldEnum
    having?: LiquidAsset_SimulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LiquidAsset_SimulationCountAggregateInputType | true
    _avg?: LiquidAsset_SimulationAvgAggregateInputType
    _sum?: LiquidAsset_SimulationSumAggregateInputType
    _min?: LiquidAsset_SimulationMinAggregateInputType
    _max?: LiquidAsset_SimulationMaxAggregateInputType
  }

  export type LiquidAsset_SimulationGroupByOutputType = {
    simulationId: number
    liquidAssetId: number
    _count: LiquidAsset_SimulationCountAggregateOutputType | null
    _avg: LiquidAsset_SimulationAvgAggregateOutputType | null
    _sum: LiquidAsset_SimulationSumAggregateOutputType | null
    _min: LiquidAsset_SimulationMinAggregateOutputType | null
    _max: LiquidAsset_SimulationMaxAggregateOutputType | null
  }

  type GetLiquidAsset_SimulationGroupByPayload<T extends LiquidAsset_SimulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LiquidAsset_SimulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LiquidAsset_SimulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LiquidAsset_SimulationGroupByOutputType[P]>
            : GetScalarType<T[P], LiquidAsset_SimulationGroupByOutputType[P]>
        }
      >
    >


  export type LiquidAsset_SimulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    liquidAssetId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    asset?: boolean | LiquidAssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["liquidAsset_Simulation"]>

  export type LiquidAsset_SimulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    liquidAssetId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    asset?: boolean | LiquidAssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["liquidAsset_Simulation"]>

  export type LiquidAsset_SimulationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    liquidAssetId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    asset?: boolean | LiquidAssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["liquidAsset_Simulation"]>

  export type LiquidAsset_SimulationSelectScalar = {
    simulationId?: boolean
    liquidAssetId?: boolean
  }

  export type LiquidAsset_SimulationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"simulationId" | "liquidAssetId", ExtArgs["result"]["liquidAsset_Simulation"]>
  export type LiquidAsset_SimulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    asset?: boolean | LiquidAssetDefaultArgs<ExtArgs>
  }
  export type LiquidAsset_SimulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    asset?: boolean | LiquidAssetDefaultArgs<ExtArgs>
  }
  export type LiquidAsset_SimulationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    asset?: boolean | LiquidAssetDefaultArgs<ExtArgs>
  }

  export type $LiquidAsset_SimulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LiquidAsset_Simulation"
    objects: {
      simulation: Prisma.$SimulationPayload<ExtArgs>
      asset: Prisma.$LiquidAssetPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      simulationId: number
      liquidAssetId: number
    }, ExtArgs["result"]["liquidAsset_Simulation"]>
    composites: {}
  }

  type LiquidAsset_SimulationGetPayload<S extends boolean | null | undefined | LiquidAsset_SimulationDefaultArgs> = $Result.GetResult<Prisma.$LiquidAsset_SimulationPayload, S>

  type LiquidAsset_SimulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LiquidAsset_SimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LiquidAsset_SimulationCountAggregateInputType | true
    }

  export interface LiquidAsset_SimulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LiquidAsset_Simulation'], meta: { name: 'LiquidAsset_Simulation' } }
    /**
     * Find zero or one LiquidAsset_Simulation that matches the filter.
     * @param {LiquidAsset_SimulationFindUniqueArgs} args - Arguments to find a LiquidAsset_Simulation
     * @example
     * // Get one LiquidAsset_Simulation
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LiquidAsset_SimulationFindUniqueArgs>(args: SelectSubset<T, LiquidAsset_SimulationFindUniqueArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LiquidAsset_Simulation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LiquidAsset_SimulationFindUniqueOrThrowArgs} args - Arguments to find a LiquidAsset_Simulation
     * @example
     * // Get one LiquidAsset_Simulation
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LiquidAsset_SimulationFindUniqueOrThrowArgs>(args: SelectSubset<T, LiquidAsset_SimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LiquidAsset_Simulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationFindFirstArgs} args - Arguments to find a LiquidAsset_Simulation
     * @example
     * // Get one LiquidAsset_Simulation
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LiquidAsset_SimulationFindFirstArgs>(args?: SelectSubset<T, LiquidAsset_SimulationFindFirstArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LiquidAsset_Simulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationFindFirstOrThrowArgs} args - Arguments to find a LiquidAsset_Simulation
     * @example
     * // Get one LiquidAsset_Simulation
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LiquidAsset_SimulationFindFirstOrThrowArgs>(args?: SelectSubset<T, LiquidAsset_SimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LiquidAsset_Simulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LiquidAsset_Simulations
     * const liquidAsset_Simulations = await prisma.liquidAsset_Simulation.findMany()
     * 
     * // Get first 10 LiquidAsset_Simulations
     * const liquidAsset_Simulations = await prisma.liquidAsset_Simulation.findMany({ take: 10 })
     * 
     * // Only select the `simulationId`
     * const liquidAsset_SimulationWithSimulationIdOnly = await prisma.liquidAsset_Simulation.findMany({ select: { simulationId: true } })
     * 
     */
    findMany<T extends LiquidAsset_SimulationFindManyArgs>(args?: SelectSubset<T, LiquidAsset_SimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LiquidAsset_Simulation.
     * @param {LiquidAsset_SimulationCreateArgs} args - Arguments to create a LiquidAsset_Simulation.
     * @example
     * // Create one LiquidAsset_Simulation
     * const LiquidAsset_Simulation = await prisma.liquidAsset_Simulation.create({
     *   data: {
     *     // ... data to create a LiquidAsset_Simulation
     *   }
     * })
     * 
     */
    create<T extends LiquidAsset_SimulationCreateArgs>(args: SelectSubset<T, LiquidAsset_SimulationCreateArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LiquidAsset_Simulations.
     * @param {LiquidAsset_SimulationCreateManyArgs} args - Arguments to create many LiquidAsset_Simulations.
     * @example
     * // Create many LiquidAsset_Simulations
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LiquidAsset_SimulationCreateManyArgs>(args?: SelectSubset<T, LiquidAsset_SimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LiquidAsset_Simulations and returns the data saved in the database.
     * @param {LiquidAsset_SimulationCreateManyAndReturnArgs} args - Arguments to create many LiquidAsset_Simulations.
     * @example
     * // Create many LiquidAsset_Simulations
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LiquidAsset_Simulations and only return the `simulationId`
     * const liquidAsset_SimulationWithSimulationIdOnly = await prisma.liquidAsset_Simulation.createManyAndReturn({
     *   select: { simulationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LiquidAsset_SimulationCreateManyAndReturnArgs>(args?: SelectSubset<T, LiquidAsset_SimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LiquidAsset_Simulation.
     * @param {LiquidAsset_SimulationDeleteArgs} args - Arguments to delete one LiquidAsset_Simulation.
     * @example
     * // Delete one LiquidAsset_Simulation
     * const LiquidAsset_Simulation = await prisma.liquidAsset_Simulation.delete({
     *   where: {
     *     // ... filter to delete one LiquidAsset_Simulation
     *   }
     * })
     * 
     */
    delete<T extends LiquidAsset_SimulationDeleteArgs>(args: SelectSubset<T, LiquidAsset_SimulationDeleteArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LiquidAsset_Simulation.
     * @param {LiquidAsset_SimulationUpdateArgs} args - Arguments to update one LiquidAsset_Simulation.
     * @example
     * // Update one LiquidAsset_Simulation
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LiquidAsset_SimulationUpdateArgs>(args: SelectSubset<T, LiquidAsset_SimulationUpdateArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LiquidAsset_Simulations.
     * @param {LiquidAsset_SimulationDeleteManyArgs} args - Arguments to filter LiquidAsset_Simulations to delete.
     * @example
     * // Delete a few LiquidAsset_Simulations
     * const { count } = await prisma.liquidAsset_Simulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LiquidAsset_SimulationDeleteManyArgs>(args?: SelectSubset<T, LiquidAsset_SimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LiquidAsset_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LiquidAsset_Simulations
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LiquidAsset_SimulationUpdateManyArgs>(args: SelectSubset<T, LiquidAsset_SimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LiquidAsset_Simulations and returns the data updated in the database.
     * @param {LiquidAsset_SimulationUpdateManyAndReturnArgs} args - Arguments to update many LiquidAsset_Simulations.
     * @example
     * // Update many LiquidAsset_Simulations
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LiquidAsset_Simulations and only return the `simulationId`
     * const liquidAsset_SimulationWithSimulationIdOnly = await prisma.liquidAsset_Simulation.updateManyAndReturn({
     *   select: { simulationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LiquidAsset_SimulationUpdateManyAndReturnArgs>(args: SelectSubset<T, LiquidAsset_SimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LiquidAsset_Simulation.
     * @param {LiquidAsset_SimulationUpsertArgs} args - Arguments to update or create a LiquidAsset_Simulation.
     * @example
     * // Update or create a LiquidAsset_Simulation
     * const liquidAsset_Simulation = await prisma.liquidAsset_Simulation.upsert({
     *   create: {
     *     // ... data to create a LiquidAsset_Simulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LiquidAsset_Simulation we want to update
     *   }
     * })
     */
    upsert<T extends LiquidAsset_SimulationUpsertArgs>(args: SelectSubset<T, LiquidAsset_SimulationUpsertArgs<ExtArgs>>): Prisma__LiquidAsset_SimulationClient<$Result.GetResult<Prisma.$LiquidAsset_SimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LiquidAsset_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationCountArgs} args - Arguments to filter LiquidAsset_Simulations to count.
     * @example
     * // Count the number of LiquidAsset_Simulations
     * const count = await prisma.liquidAsset_Simulation.count({
     *   where: {
     *     // ... the filter for the LiquidAsset_Simulations we want to count
     *   }
     * })
    **/
    count<T extends LiquidAsset_SimulationCountArgs>(
      args?: Subset<T, LiquidAsset_SimulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LiquidAsset_SimulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LiquidAsset_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LiquidAsset_SimulationAggregateArgs>(args: Subset<T, LiquidAsset_SimulationAggregateArgs>): Prisma.PrismaPromise<GetLiquidAsset_SimulationAggregateType<T>>

    /**
     * Group by LiquidAsset_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LiquidAsset_SimulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LiquidAsset_SimulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LiquidAsset_SimulationGroupByArgs['orderBy'] }
        : { orderBy?: LiquidAsset_SimulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LiquidAsset_SimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLiquidAsset_SimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LiquidAsset_Simulation model
   */
  readonly fields: LiquidAsset_SimulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LiquidAsset_Simulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LiquidAsset_SimulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulation<T extends SimulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SimulationDefaultArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    asset<T extends LiquidAssetDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LiquidAssetDefaultArgs<ExtArgs>>): Prisma__LiquidAssetClient<$Result.GetResult<Prisma.$LiquidAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LiquidAsset_Simulation model
   */
  interface LiquidAsset_SimulationFieldRefs {
    readonly simulationId: FieldRef<"LiquidAsset_Simulation", 'Int'>
    readonly liquidAssetId: FieldRef<"LiquidAsset_Simulation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * LiquidAsset_Simulation findUnique
   */
  export type LiquidAsset_SimulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset_Simulation to fetch.
     */
    where: LiquidAsset_SimulationWhereUniqueInput
  }

  /**
   * LiquidAsset_Simulation findUniqueOrThrow
   */
  export type LiquidAsset_SimulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset_Simulation to fetch.
     */
    where: LiquidAsset_SimulationWhereUniqueInput
  }

  /**
   * LiquidAsset_Simulation findFirst
   */
  export type LiquidAsset_SimulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset_Simulation to fetch.
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAsset_Simulations to fetch.
     */
    orderBy?: LiquidAsset_SimulationOrderByWithRelationInput | LiquidAsset_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LiquidAsset_Simulations.
     */
    cursor?: LiquidAsset_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAsset_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAsset_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LiquidAsset_Simulations.
     */
    distinct?: LiquidAsset_SimulationScalarFieldEnum | LiquidAsset_SimulationScalarFieldEnum[]
  }

  /**
   * LiquidAsset_Simulation findFirstOrThrow
   */
  export type LiquidAsset_SimulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset_Simulation to fetch.
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAsset_Simulations to fetch.
     */
    orderBy?: LiquidAsset_SimulationOrderByWithRelationInput | LiquidAsset_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LiquidAsset_Simulations.
     */
    cursor?: LiquidAsset_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAsset_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAsset_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LiquidAsset_Simulations.
     */
    distinct?: LiquidAsset_SimulationScalarFieldEnum | LiquidAsset_SimulationScalarFieldEnum[]
  }

  /**
   * LiquidAsset_Simulation findMany
   */
  export type LiquidAsset_SimulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which LiquidAsset_Simulations to fetch.
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LiquidAsset_Simulations to fetch.
     */
    orderBy?: LiquidAsset_SimulationOrderByWithRelationInput | LiquidAsset_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LiquidAsset_Simulations.
     */
    cursor?: LiquidAsset_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LiquidAsset_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LiquidAsset_Simulations.
     */
    skip?: number
    distinct?: LiquidAsset_SimulationScalarFieldEnum | LiquidAsset_SimulationScalarFieldEnum[]
  }

  /**
   * LiquidAsset_Simulation create
   */
  export type LiquidAsset_SimulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to create a LiquidAsset_Simulation.
     */
    data: XOR<LiquidAsset_SimulationCreateInput, LiquidAsset_SimulationUncheckedCreateInput>
  }

  /**
   * LiquidAsset_Simulation createMany
   */
  export type LiquidAsset_SimulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LiquidAsset_Simulations.
     */
    data: LiquidAsset_SimulationCreateManyInput | LiquidAsset_SimulationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LiquidAsset_Simulation createManyAndReturn
   */
  export type LiquidAsset_SimulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * The data used to create many LiquidAsset_Simulations.
     */
    data: LiquidAsset_SimulationCreateManyInput | LiquidAsset_SimulationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LiquidAsset_Simulation update
   */
  export type LiquidAsset_SimulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to update a LiquidAsset_Simulation.
     */
    data: XOR<LiquidAsset_SimulationUpdateInput, LiquidAsset_SimulationUncheckedUpdateInput>
    /**
     * Choose, which LiquidAsset_Simulation to update.
     */
    where: LiquidAsset_SimulationWhereUniqueInput
  }

  /**
   * LiquidAsset_Simulation updateMany
   */
  export type LiquidAsset_SimulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LiquidAsset_Simulations.
     */
    data: XOR<LiquidAsset_SimulationUpdateManyMutationInput, LiquidAsset_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which LiquidAsset_Simulations to update
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * Limit how many LiquidAsset_Simulations to update.
     */
    limit?: number
  }

  /**
   * LiquidAsset_Simulation updateManyAndReturn
   */
  export type LiquidAsset_SimulationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * The data used to update LiquidAsset_Simulations.
     */
    data: XOR<LiquidAsset_SimulationUpdateManyMutationInput, LiquidAsset_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which LiquidAsset_Simulations to update
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * Limit how many LiquidAsset_Simulations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LiquidAsset_Simulation upsert
   */
  export type LiquidAsset_SimulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * The filter to search for the LiquidAsset_Simulation to update in case it exists.
     */
    where: LiquidAsset_SimulationWhereUniqueInput
    /**
     * In case the LiquidAsset_Simulation found by the `where` argument doesn't exist, create a new LiquidAsset_Simulation with this data.
     */
    create: XOR<LiquidAsset_SimulationCreateInput, LiquidAsset_SimulationUncheckedCreateInput>
    /**
     * In case the LiquidAsset_Simulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LiquidAsset_SimulationUpdateInput, LiquidAsset_SimulationUncheckedUpdateInput>
  }

  /**
   * LiquidAsset_Simulation delete
   */
  export type LiquidAsset_SimulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
    /**
     * Filter which LiquidAsset_Simulation to delete.
     */
    where: LiquidAsset_SimulationWhereUniqueInput
  }

  /**
   * LiquidAsset_Simulation deleteMany
   */
  export type LiquidAsset_SimulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LiquidAsset_Simulations to delete
     */
    where?: LiquidAsset_SimulationWhereInput
    /**
     * Limit how many LiquidAsset_Simulations to delete.
     */
    limit?: number
  }

  /**
   * LiquidAsset_Simulation without action
   */
  export type LiquidAsset_SimulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LiquidAsset_Simulation
     */
    select?: LiquidAsset_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LiquidAsset_Simulation
     */
    omit?: LiquidAsset_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LiquidAsset_SimulationInclude<ExtArgs> | null
  }


  /**
   * Model Property_Simulation
   */

  export type AggregateProperty_Simulation = {
    _count: Property_SimulationCountAggregateOutputType | null
    _avg: Property_SimulationAvgAggregateOutputType | null
    _sum: Property_SimulationSumAggregateOutputType | null
    _min: Property_SimulationMinAggregateOutputType | null
    _max: Property_SimulationMaxAggregateOutputType | null
  }

  export type Property_SimulationAvgAggregateOutputType = {
    simulationId: number | null
    propertyId: number | null
  }

  export type Property_SimulationSumAggregateOutputType = {
    simulationId: number | null
    propertyId: number | null
  }

  export type Property_SimulationMinAggregateOutputType = {
    simulationId: number | null
    propertyId: number | null
  }

  export type Property_SimulationMaxAggregateOutputType = {
    simulationId: number | null
    propertyId: number | null
  }

  export type Property_SimulationCountAggregateOutputType = {
    simulationId: number
    propertyId: number
    _all: number
  }


  export type Property_SimulationAvgAggregateInputType = {
    simulationId?: true
    propertyId?: true
  }

  export type Property_SimulationSumAggregateInputType = {
    simulationId?: true
    propertyId?: true
  }

  export type Property_SimulationMinAggregateInputType = {
    simulationId?: true
    propertyId?: true
  }

  export type Property_SimulationMaxAggregateInputType = {
    simulationId?: true
    propertyId?: true
  }

  export type Property_SimulationCountAggregateInputType = {
    simulationId?: true
    propertyId?: true
    _all?: true
  }

  export type Property_SimulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Property_Simulation to aggregate.
     */
    where?: Property_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Property_Simulations to fetch.
     */
    orderBy?: Property_SimulationOrderByWithRelationInput | Property_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Property_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Property_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Property_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Property_Simulations
    **/
    _count?: true | Property_SimulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Property_SimulationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Property_SimulationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Property_SimulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Property_SimulationMaxAggregateInputType
  }

  export type GetProperty_SimulationAggregateType<T extends Property_SimulationAggregateArgs> = {
        [P in keyof T & keyof AggregateProperty_Simulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProperty_Simulation[P]>
      : GetScalarType<T[P], AggregateProperty_Simulation[P]>
  }




  export type Property_SimulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Property_SimulationWhereInput
    orderBy?: Property_SimulationOrderByWithAggregationInput | Property_SimulationOrderByWithAggregationInput[]
    by: Property_SimulationScalarFieldEnum[] | Property_SimulationScalarFieldEnum
    having?: Property_SimulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Property_SimulationCountAggregateInputType | true
    _avg?: Property_SimulationAvgAggregateInputType
    _sum?: Property_SimulationSumAggregateInputType
    _min?: Property_SimulationMinAggregateInputType
    _max?: Property_SimulationMaxAggregateInputType
  }

  export type Property_SimulationGroupByOutputType = {
    simulationId: number
    propertyId: number
    _count: Property_SimulationCountAggregateOutputType | null
    _avg: Property_SimulationAvgAggregateOutputType | null
    _sum: Property_SimulationSumAggregateOutputType | null
    _min: Property_SimulationMinAggregateOutputType | null
    _max: Property_SimulationMaxAggregateOutputType | null
  }

  type GetProperty_SimulationGroupByPayload<T extends Property_SimulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Property_SimulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Property_SimulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Property_SimulationGroupByOutputType[P]>
            : GetScalarType<T[P], Property_SimulationGroupByOutputType[P]>
        }
      >
    >


  export type Property_SimulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    propertyId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    property?: boolean | PropertyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["property_Simulation"]>

  export type Property_SimulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    propertyId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    property?: boolean | PropertyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["property_Simulation"]>

  export type Property_SimulationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    propertyId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    property?: boolean | PropertyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["property_Simulation"]>

  export type Property_SimulationSelectScalar = {
    simulationId?: boolean
    propertyId?: boolean
  }

  export type Property_SimulationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"simulationId" | "propertyId", ExtArgs["result"]["property_Simulation"]>
  export type Property_SimulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    property?: boolean | PropertyDefaultArgs<ExtArgs>
  }
  export type Property_SimulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    property?: boolean | PropertyDefaultArgs<ExtArgs>
  }
  export type Property_SimulationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    property?: boolean | PropertyDefaultArgs<ExtArgs>
  }

  export type $Property_SimulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Property_Simulation"
    objects: {
      simulation: Prisma.$SimulationPayload<ExtArgs>
      property: Prisma.$PropertyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      simulationId: number
      propertyId: number
    }, ExtArgs["result"]["property_Simulation"]>
    composites: {}
  }

  type Property_SimulationGetPayload<S extends boolean | null | undefined | Property_SimulationDefaultArgs> = $Result.GetResult<Prisma.$Property_SimulationPayload, S>

  type Property_SimulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Property_SimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Property_SimulationCountAggregateInputType | true
    }

  export interface Property_SimulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Property_Simulation'], meta: { name: 'Property_Simulation' } }
    /**
     * Find zero or one Property_Simulation that matches the filter.
     * @param {Property_SimulationFindUniqueArgs} args - Arguments to find a Property_Simulation
     * @example
     * // Get one Property_Simulation
     * const property_Simulation = await prisma.property_Simulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Property_SimulationFindUniqueArgs>(args: SelectSubset<T, Property_SimulationFindUniqueArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Property_Simulation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Property_SimulationFindUniqueOrThrowArgs} args - Arguments to find a Property_Simulation
     * @example
     * // Get one Property_Simulation
     * const property_Simulation = await prisma.property_Simulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Property_SimulationFindUniqueOrThrowArgs>(args: SelectSubset<T, Property_SimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Property_Simulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationFindFirstArgs} args - Arguments to find a Property_Simulation
     * @example
     * // Get one Property_Simulation
     * const property_Simulation = await prisma.property_Simulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Property_SimulationFindFirstArgs>(args?: SelectSubset<T, Property_SimulationFindFirstArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Property_Simulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationFindFirstOrThrowArgs} args - Arguments to find a Property_Simulation
     * @example
     * // Get one Property_Simulation
     * const property_Simulation = await prisma.property_Simulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Property_SimulationFindFirstOrThrowArgs>(args?: SelectSubset<T, Property_SimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Property_Simulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Property_Simulations
     * const property_Simulations = await prisma.property_Simulation.findMany()
     * 
     * // Get first 10 Property_Simulations
     * const property_Simulations = await prisma.property_Simulation.findMany({ take: 10 })
     * 
     * // Only select the `simulationId`
     * const property_SimulationWithSimulationIdOnly = await prisma.property_Simulation.findMany({ select: { simulationId: true } })
     * 
     */
    findMany<T extends Property_SimulationFindManyArgs>(args?: SelectSubset<T, Property_SimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Property_Simulation.
     * @param {Property_SimulationCreateArgs} args - Arguments to create a Property_Simulation.
     * @example
     * // Create one Property_Simulation
     * const Property_Simulation = await prisma.property_Simulation.create({
     *   data: {
     *     // ... data to create a Property_Simulation
     *   }
     * })
     * 
     */
    create<T extends Property_SimulationCreateArgs>(args: SelectSubset<T, Property_SimulationCreateArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Property_Simulations.
     * @param {Property_SimulationCreateManyArgs} args - Arguments to create many Property_Simulations.
     * @example
     * // Create many Property_Simulations
     * const property_Simulation = await prisma.property_Simulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Property_SimulationCreateManyArgs>(args?: SelectSubset<T, Property_SimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Property_Simulations and returns the data saved in the database.
     * @param {Property_SimulationCreateManyAndReturnArgs} args - Arguments to create many Property_Simulations.
     * @example
     * // Create many Property_Simulations
     * const property_Simulation = await prisma.property_Simulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Property_Simulations and only return the `simulationId`
     * const property_SimulationWithSimulationIdOnly = await prisma.property_Simulation.createManyAndReturn({
     *   select: { simulationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends Property_SimulationCreateManyAndReturnArgs>(args?: SelectSubset<T, Property_SimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Property_Simulation.
     * @param {Property_SimulationDeleteArgs} args - Arguments to delete one Property_Simulation.
     * @example
     * // Delete one Property_Simulation
     * const Property_Simulation = await prisma.property_Simulation.delete({
     *   where: {
     *     // ... filter to delete one Property_Simulation
     *   }
     * })
     * 
     */
    delete<T extends Property_SimulationDeleteArgs>(args: SelectSubset<T, Property_SimulationDeleteArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Property_Simulation.
     * @param {Property_SimulationUpdateArgs} args - Arguments to update one Property_Simulation.
     * @example
     * // Update one Property_Simulation
     * const property_Simulation = await prisma.property_Simulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Property_SimulationUpdateArgs>(args: SelectSubset<T, Property_SimulationUpdateArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Property_Simulations.
     * @param {Property_SimulationDeleteManyArgs} args - Arguments to filter Property_Simulations to delete.
     * @example
     * // Delete a few Property_Simulations
     * const { count } = await prisma.property_Simulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Property_SimulationDeleteManyArgs>(args?: SelectSubset<T, Property_SimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Property_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Property_Simulations
     * const property_Simulation = await prisma.property_Simulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Property_SimulationUpdateManyArgs>(args: SelectSubset<T, Property_SimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Property_Simulations and returns the data updated in the database.
     * @param {Property_SimulationUpdateManyAndReturnArgs} args - Arguments to update many Property_Simulations.
     * @example
     * // Update many Property_Simulations
     * const property_Simulation = await prisma.property_Simulation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Property_Simulations and only return the `simulationId`
     * const property_SimulationWithSimulationIdOnly = await prisma.property_Simulation.updateManyAndReturn({
     *   select: { simulationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends Property_SimulationUpdateManyAndReturnArgs>(args: SelectSubset<T, Property_SimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Property_Simulation.
     * @param {Property_SimulationUpsertArgs} args - Arguments to update or create a Property_Simulation.
     * @example
     * // Update or create a Property_Simulation
     * const property_Simulation = await prisma.property_Simulation.upsert({
     *   create: {
     *     // ... data to create a Property_Simulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Property_Simulation we want to update
     *   }
     * })
     */
    upsert<T extends Property_SimulationUpsertArgs>(args: SelectSubset<T, Property_SimulationUpsertArgs<ExtArgs>>): Prisma__Property_SimulationClient<$Result.GetResult<Prisma.$Property_SimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Property_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationCountArgs} args - Arguments to filter Property_Simulations to count.
     * @example
     * // Count the number of Property_Simulations
     * const count = await prisma.property_Simulation.count({
     *   where: {
     *     // ... the filter for the Property_Simulations we want to count
     *   }
     * })
    **/
    count<T extends Property_SimulationCountArgs>(
      args?: Subset<T, Property_SimulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Property_SimulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Property_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Property_SimulationAggregateArgs>(args: Subset<T, Property_SimulationAggregateArgs>): Prisma.PrismaPromise<GetProperty_SimulationAggregateType<T>>

    /**
     * Group by Property_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Property_SimulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Property_SimulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Property_SimulationGroupByArgs['orderBy'] }
        : { orderBy?: Property_SimulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Property_SimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProperty_SimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Property_Simulation model
   */
  readonly fields: Property_SimulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Property_Simulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Property_SimulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulation<T extends SimulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SimulationDefaultArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    property<T extends PropertyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PropertyDefaultArgs<ExtArgs>>): Prisma__PropertyClient<$Result.GetResult<Prisma.$PropertyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Property_Simulation model
   */
  interface Property_SimulationFieldRefs {
    readonly simulationId: FieldRef<"Property_Simulation", 'Int'>
    readonly propertyId: FieldRef<"Property_Simulation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Property_Simulation findUnique
   */
  export type Property_SimulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Property_Simulation to fetch.
     */
    where: Property_SimulationWhereUniqueInput
  }

  /**
   * Property_Simulation findUniqueOrThrow
   */
  export type Property_SimulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Property_Simulation to fetch.
     */
    where: Property_SimulationWhereUniqueInput
  }

  /**
   * Property_Simulation findFirst
   */
  export type Property_SimulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Property_Simulation to fetch.
     */
    where?: Property_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Property_Simulations to fetch.
     */
    orderBy?: Property_SimulationOrderByWithRelationInput | Property_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Property_Simulations.
     */
    cursor?: Property_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Property_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Property_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Property_Simulations.
     */
    distinct?: Property_SimulationScalarFieldEnum | Property_SimulationScalarFieldEnum[]
  }

  /**
   * Property_Simulation findFirstOrThrow
   */
  export type Property_SimulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Property_Simulation to fetch.
     */
    where?: Property_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Property_Simulations to fetch.
     */
    orderBy?: Property_SimulationOrderByWithRelationInput | Property_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Property_Simulations.
     */
    cursor?: Property_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Property_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Property_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Property_Simulations.
     */
    distinct?: Property_SimulationScalarFieldEnum | Property_SimulationScalarFieldEnum[]
  }

  /**
   * Property_Simulation findMany
   */
  export type Property_SimulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which Property_Simulations to fetch.
     */
    where?: Property_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Property_Simulations to fetch.
     */
    orderBy?: Property_SimulationOrderByWithRelationInput | Property_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Property_Simulations.
     */
    cursor?: Property_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Property_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Property_Simulations.
     */
    skip?: number
    distinct?: Property_SimulationScalarFieldEnum | Property_SimulationScalarFieldEnum[]
  }

  /**
   * Property_Simulation create
   */
  export type Property_SimulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to create a Property_Simulation.
     */
    data: XOR<Property_SimulationCreateInput, Property_SimulationUncheckedCreateInput>
  }

  /**
   * Property_Simulation createMany
   */
  export type Property_SimulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Property_Simulations.
     */
    data: Property_SimulationCreateManyInput | Property_SimulationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Property_Simulation createManyAndReturn
   */
  export type Property_SimulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * The data used to create many Property_Simulations.
     */
    data: Property_SimulationCreateManyInput | Property_SimulationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Property_Simulation update
   */
  export type Property_SimulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to update a Property_Simulation.
     */
    data: XOR<Property_SimulationUpdateInput, Property_SimulationUncheckedUpdateInput>
    /**
     * Choose, which Property_Simulation to update.
     */
    where: Property_SimulationWhereUniqueInput
  }

  /**
   * Property_Simulation updateMany
   */
  export type Property_SimulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Property_Simulations.
     */
    data: XOR<Property_SimulationUpdateManyMutationInput, Property_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Property_Simulations to update
     */
    where?: Property_SimulationWhereInput
    /**
     * Limit how many Property_Simulations to update.
     */
    limit?: number
  }

  /**
   * Property_Simulation updateManyAndReturn
   */
  export type Property_SimulationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * The data used to update Property_Simulations.
     */
    data: XOR<Property_SimulationUpdateManyMutationInput, Property_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which Property_Simulations to update
     */
    where?: Property_SimulationWhereInput
    /**
     * Limit how many Property_Simulations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Property_Simulation upsert
   */
  export type Property_SimulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * The filter to search for the Property_Simulation to update in case it exists.
     */
    where: Property_SimulationWhereUniqueInput
    /**
     * In case the Property_Simulation found by the `where` argument doesn't exist, create a new Property_Simulation with this data.
     */
    create: XOR<Property_SimulationCreateInput, Property_SimulationUncheckedCreateInput>
    /**
     * In case the Property_Simulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Property_SimulationUpdateInput, Property_SimulationUncheckedUpdateInput>
  }

  /**
   * Property_Simulation delete
   */
  export type Property_SimulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
    /**
     * Filter which Property_Simulation to delete.
     */
    where: Property_SimulationWhereUniqueInput
  }

  /**
   * Property_Simulation deleteMany
   */
  export type Property_SimulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Property_Simulations to delete
     */
    where?: Property_SimulationWhereInput
    /**
     * Limit how many Property_Simulations to delete.
     */
    limit?: number
  }

  /**
   * Property_Simulation without action
   */
  export type Property_SimulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Property_Simulation
     */
    select?: Property_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Property_Simulation
     */
    omit?: Property_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Property_SimulationInclude<ExtArgs> | null
  }


  /**
   * Model PeriodicTransaction_Simulation
   */

  export type AggregatePeriodicTransaction_Simulation = {
    _count: PeriodicTransaction_SimulationCountAggregateOutputType | null
    _avg: PeriodicTransaction_SimulationAvgAggregateOutputType | null
    _sum: PeriodicTransaction_SimulationSumAggregateOutputType | null
    _min: PeriodicTransaction_SimulationMinAggregateOutputType | null
    _max: PeriodicTransaction_SimulationMaxAggregateOutputType | null
  }

  export type PeriodicTransaction_SimulationAvgAggregateOutputType = {
    simulationId: number | null
    periodicTransactionId: number | null
  }

  export type PeriodicTransaction_SimulationSumAggregateOutputType = {
    simulationId: number | null
    periodicTransactionId: number | null
  }

  export type PeriodicTransaction_SimulationMinAggregateOutputType = {
    simulationId: number | null
    periodicTransactionId: number | null
  }

  export type PeriodicTransaction_SimulationMaxAggregateOutputType = {
    simulationId: number | null
    periodicTransactionId: number | null
  }

  export type PeriodicTransaction_SimulationCountAggregateOutputType = {
    simulationId: number
    periodicTransactionId: number
    _all: number
  }


  export type PeriodicTransaction_SimulationAvgAggregateInputType = {
    simulationId?: true
    periodicTransactionId?: true
  }

  export type PeriodicTransaction_SimulationSumAggregateInputType = {
    simulationId?: true
    periodicTransactionId?: true
  }

  export type PeriodicTransaction_SimulationMinAggregateInputType = {
    simulationId?: true
    periodicTransactionId?: true
  }

  export type PeriodicTransaction_SimulationMaxAggregateInputType = {
    simulationId?: true
    periodicTransactionId?: true
  }

  export type PeriodicTransaction_SimulationCountAggregateInputType = {
    simulationId?: true
    periodicTransactionId?: true
    _all?: true
  }

  export type PeriodicTransaction_SimulationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PeriodicTransaction_Simulation to aggregate.
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransaction_Simulations to fetch.
     */
    orderBy?: PeriodicTransaction_SimulationOrderByWithRelationInput | PeriodicTransaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PeriodicTransaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransaction_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PeriodicTransaction_Simulations
    **/
    _count?: true | PeriodicTransaction_SimulationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PeriodicTransaction_SimulationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PeriodicTransaction_SimulationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PeriodicTransaction_SimulationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PeriodicTransaction_SimulationMaxAggregateInputType
  }

  export type GetPeriodicTransaction_SimulationAggregateType<T extends PeriodicTransaction_SimulationAggregateArgs> = {
        [P in keyof T & keyof AggregatePeriodicTransaction_Simulation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePeriodicTransaction_Simulation[P]>
      : GetScalarType<T[P], AggregatePeriodicTransaction_Simulation[P]>
  }




  export type PeriodicTransaction_SimulationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PeriodicTransaction_SimulationWhereInput
    orderBy?: PeriodicTransaction_SimulationOrderByWithAggregationInput | PeriodicTransaction_SimulationOrderByWithAggregationInput[]
    by: PeriodicTransaction_SimulationScalarFieldEnum[] | PeriodicTransaction_SimulationScalarFieldEnum
    having?: PeriodicTransaction_SimulationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PeriodicTransaction_SimulationCountAggregateInputType | true
    _avg?: PeriodicTransaction_SimulationAvgAggregateInputType
    _sum?: PeriodicTransaction_SimulationSumAggregateInputType
    _min?: PeriodicTransaction_SimulationMinAggregateInputType
    _max?: PeriodicTransaction_SimulationMaxAggregateInputType
  }

  export type PeriodicTransaction_SimulationGroupByOutputType = {
    simulationId: number
    periodicTransactionId: number
    _count: PeriodicTransaction_SimulationCountAggregateOutputType | null
    _avg: PeriodicTransaction_SimulationAvgAggregateOutputType | null
    _sum: PeriodicTransaction_SimulationSumAggregateOutputType | null
    _min: PeriodicTransaction_SimulationMinAggregateOutputType | null
    _max: PeriodicTransaction_SimulationMaxAggregateOutputType | null
  }

  type GetPeriodicTransaction_SimulationGroupByPayload<T extends PeriodicTransaction_SimulationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PeriodicTransaction_SimulationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PeriodicTransaction_SimulationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PeriodicTransaction_SimulationGroupByOutputType[P]>
            : GetScalarType<T[P], PeriodicTransaction_SimulationGroupByOutputType[P]>
        }
      >
    >


  export type PeriodicTransaction_SimulationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    periodicTransactionId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    periodicTransaction?: boolean | PeriodicTransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["periodicTransaction_Simulation"]>

  export type PeriodicTransaction_SimulationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    periodicTransactionId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    periodicTransaction?: boolean | PeriodicTransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["periodicTransaction_Simulation"]>

  export type PeriodicTransaction_SimulationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    simulationId?: boolean
    periodicTransactionId?: boolean
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    periodicTransaction?: boolean | PeriodicTransactionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["periodicTransaction_Simulation"]>

  export type PeriodicTransaction_SimulationSelectScalar = {
    simulationId?: boolean
    periodicTransactionId?: boolean
  }

  export type PeriodicTransaction_SimulationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"simulationId" | "periodicTransactionId", ExtArgs["result"]["periodicTransaction_Simulation"]>
  export type PeriodicTransaction_SimulationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    periodicTransaction?: boolean | PeriodicTransactionDefaultArgs<ExtArgs>
  }
  export type PeriodicTransaction_SimulationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    periodicTransaction?: boolean | PeriodicTransactionDefaultArgs<ExtArgs>
  }
  export type PeriodicTransaction_SimulationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    simulation?: boolean | SimulationDefaultArgs<ExtArgs>
    periodicTransaction?: boolean | PeriodicTransactionDefaultArgs<ExtArgs>
  }

  export type $PeriodicTransaction_SimulationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PeriodicTransaction_Simulation"
    objects: {
      simulation: Prisma.$SimulationPayload<ExtArgs>
      periodicTransaction: Prisma.$PeriodicTransactionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      simulationId: number
      periodicTransactionId: number
    }, ExtArgs["result"]["periodicTransaction_Simulation"]>
    composites: {}
  }

  type PeriodicTransaction_SimulationGetPayload<S extends boolean | null | undefined | PeriodicTransaction_SimulationDefaultArgs> = $Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload, S>

  type PeriodicTransaction_SimulationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PeriodicTransaction_SimulationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PeriodicTransaction_SimulationCountAggregateInputType | true
    }

  export interface PeriodicTransaction_SimulationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PeriodicTransaction_Simulation'], meta: { name: 'PeriodicTransaction_Simulation' } }
    /**
     * Find zero or one PeriodicTransaction_Simulation that matches the filter.
     * @param {PeriodicTransaction_SimulationFindUniqueArgs} args - Arguments to find a PeriodicTransaction_Simulation
     * @example
     * // Get one PeriodicTransaction_Simulation
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PeriodicTransaction_SimulationFindUniqueArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationFindUniqueArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PeriodicTransaction_Simulation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PeriodicTransaction_SimulationFindUniqueOrThrowArgs} args - Arguments to find a PeriodicTransaction_Simulation
     * @example
     * // Get one PeriodicTransaction_Simulation
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PeriodicTransaction_SimulationFindUniqueOrThrowArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PeriodicTransaction_Simulation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationFindFirstArgs} args - Arguments to find a PeriodicTransaction_Simulation
     * @example
     * // Get one PeriodicTransaction_Simulation
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PeriodicTransaction_SimulationFindFirstArgs>(args?: SelectSubset<T, PeriodicTransaction_SimulationFindFirstArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PeriodicTransaction_Simulation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationFindFirstOrThrowArgs} args - Arguments to find a PeriodicTransaction_Simulation
     * @example
     * // Get one PeriodicTransaction_Simulation
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PeriodicTransaction_SimulationFindFirstOrThrowArgs>(args?: SelectSubset<T, PeriodicTransaction_SimulationFindFirstOrThrowArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PeriodicTransaction_Simulations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PeriodicTransaction_Simulations
     * const periodicTransaction_Simulations = await prisma.periodicTransaction_Simulation.findMany()
     * 
     * // Get first 10 PeriodicTransaction_Simulations
     * const periodicTransaction_Simulations = await prisma.periodicTransaction_Simulation.findMany({ take: 10 })
     * 
     * // Only select the `simulationId`
     * const periodicTransaction_SimulationWithSimulationIdOnly = await prisma.periodicTransaction_Simulation.findMany({ select: { simulationId: true } })
     * 
     */
    findMany<T extends PeriodicTransaction_SimulationFindManyArgs>(args?: SelectSubset<T, PeriodicTransaction_SimulationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PeriodicTransaction_Simulation.
     * @param {PeriodicTransaction_SimulationCreateArgs} args - Arguments to create a PeriodicTransaction_Simulation.
     * @example
     * // Create one PeriodicTransaction_Simulation
     * const PeriodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.create({
     *   data: {
     *     // ... data to create a PeriodicTransaction_Simulation
     *   }
     * })
     * 
     */
    create<T extends PeriodicTransaction_SimulationCreateArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationCreateArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PeriodicTransaction_Simulations.
     * @param {PeriodicTransaction_SimulationCreateManyArgs} args - Arguments to create many PeriodicTransaction_Simulations.
     * @example
     * // Create many PeriodicTransaction_Simulations
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PeriodicTransaction_SimulationCreateManyArgs>(args?: SelectSubset<T, PeriodicTransaction_SimulationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PeriodicTransaction_Simulations and returns the data saved in the database.
     * @param {PeriodicTransaction_SimulationCreateManyAndReturnArgs} args - Arguments to create many PeriodicTransaction_Simulations.
     * @example
     * // Create many PeriodicTransaction_Simulations
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PeriodicTransaction_Simulations and only return the `simulationId`
     * const periodicTransaction_SimulationWithSimulationIdOnly = await prisma.periodicTransaction_Simulation.createManyAndReturn({
     *   select: { simulationId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PeriodicTransaction_SimulationCreateManyAndReturnArgs>(args?: SelectSubset<T, PeriodicTransaction_SimulationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PeriodicTransaction_Simulation.
     * @param {PeriodicTransaction_SimulationDeleteArgs} args - Arguments to delete one PeriodicTransaction_Simulation.
     * @example
     * // Delete one PeriodicTransaction_Simulation
     * const PeriodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.delete({
     *   where: {
     *     // ... filter to delete one PeriodicTransaction_Simulation
     *   }
     * })
     * 
     */
    delete<T extends PeriodicTransaction_SimulationDeleteArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationDeleteArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PeriodicTransaction_Simulation.
     * @param {PeriodicTransaction_SimulationUpdateArgs} args - Arguments to update one PeriodicTransaction_Simulation.
     * @example
     * // Update one PeriodicTransaction_Simulation
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PeriodicTransaction_SimulationUpdateArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationUpdateArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PeriodicTransaction_Simulations.
     * @param {PeriodicTransaction_SimulationDeleteManyArgs} args - Arguments to filter PeriodicTransaction_Simulations to delete.
     * @example
     * // Delete a few PeriodicTransaction_Simulations
     * const { count } = await prisma.periodicTransaction_Simulation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PeriodicTransaction_SimulationDeleteManyArgs>(args?: SelectSubset<T, PeriodicTransaction_SimulationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PeriodicTransaction_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PeriodicTransaction_Simulations
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PeriodicTransaction_SimulationUpdateManyArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PeriodicTransaction_Simulations and returns the data updated in the database.
     * @param {PeriodicTransaction_SimulationUpdateManyAndReturnArgs} args - Arguments to update many PeriodicTransaction_Simulations.
     * @example
     * // Update many PeriodicTransaction_Simulations
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PeriodicTransaction_Simulations and only return the `simulationId`
     * const periodicTransaction_SimulationWithSimulationIdOnly = await prisma.periodicTransaction_Simulation.updateManyAndReturn({
     *   select: { simulationId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PeriodicTransaction_SimulationUpdateManyAndReturnArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PeriodicTransaction_Simulation.
     * @param {PeriodicTransaction_SimulationUpsertArgs} args - Arguments to update or create a PeriodicTransaction_Simulation.
     * @example
     * // Update or create a PeriodicTransaction_Simulation
     * const periodicTransaction_Simulation = await prisma.periodicTransaction_Simulation.upsert({
     *   create: {
     *     // ... data to create a PeriodicTransaction_Simulation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PeriodicTransaction_Simulation we want to update
     *   }
     * })
     */
    upsert<T extends PeriodicTransaction_SimulationUpsertArgs>(args: SelectSubset<T, PeriodicTransaction_SimulationUpsertArgs<ExtArgs>>): Prisma__PeriodicTransaction_SimulationClient<$Result.GetResult<Prisma.$PeriodicTransaction_SimulationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PeriodicTransaction_Simulations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationCountArgs} args - Arguments to filter PeriodicTransaction_Simulations to count.
     * @example
     * // Count the number of PeriodicTransaction_Simulations
     * const count = await prisma.periodicTransaction_Simulation.count({
     *   where: {
     *     // ... the filter for the PeriodicTransaction_Simulations we want to count
     *   }
     * })
    **/
    count<T extends PeriodicTransaction_SimulationCountArgs>(
      args?: Subset<T, PeriodicTransaction_SimulationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PeriodicTransaction_SimulationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PeriodicTransaction_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PeriodicTransaction_SimulationAggregateArgs>(args: Subset<T, PeriodicTransaction_SimulationAggregateArgs>): Prisma.PrismaPromise<GetPeriodicTransaction_SimulationAggregateType<T>>

    /**
     * Group by PeriodicTransaction_Simulation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriodicTransaction_SimulationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PeriodicTransaction_SimulationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PeriodicTransaction_SimulationGroupByArgs['orderBy'] }
        : { orderBy?: PeriodicTransaction_SimulationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PeriodicTransaction_SimulationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPeriodicTransaction_SimulationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PeriodicTransaction_Simulation model
   */
  readonly fields: PeriodicTransaction_SimulationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PeriodicTransaction_Simulation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PeriodicTransaction_SimulationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    simulation<T extends SimulationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SimulationDefaultArgs<ExtArgs>>): Prisma__SimulationClient<$Result.GetResult<Prisma.$SimulationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    periodicTransaction<T extends PeriodicTransactionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PeriodicTransactionDefaultArgs<ExtArgs>>): Prisma__PeriodicTransactionClient<$Result.GetResult<Prisma.$PeriodicTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PeriodicTransaction_Simulation model
   */
  interface PeriodicTransaction_SimulationFieldRefs {
    readonly simulationId: FieldRef<"PeriodicTransaction_Simulation", 'Int'>
    readonly periodicTransactionId: FieldRef<"PeriodicTransaction_Simulation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PeriodicTransaction_Simulation findUnique
   */
  export type PeriodicTransaction_SimulationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction_Simulation to fetch.
     */
    where: PeriodicTransaction_SimulationWhereUniqueInput
  }

  /**
   * PeriodicTransaction_Simulation findUniqueOrThrow
   */
  export type PeriodicTransaction_SimulationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction_Simulation to fetch.
     */
    where: PeriodicTransaction_SimulationWhereUniqueInput
  }

  /**
   * PeriodicTransaction_Simulation findFirst
   */
  export type PeriodicTransaction_SimulationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction_Simulation to fetch.
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransaction_Simulations to fetch.
     */
    orderBy?: PeriodicTransaction_SimulationOrderByWithRelationInput | PeriodicTransaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PeriodicTransaction_Simulations.
     */
    cursor?: PeriodicTransaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransaction_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriodicTransaction_Simulations.
     */
    distinct?: PeriodicTransaction_SimulationScalarFieldEnum | PeriodicTransaction_SimulationScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction_Simulation findFirstOrThrow
   */
  export type PeriodicTransaction_SimulationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction_Simulation to fetch.
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransaction_Simulations to fetch.
     */
    orderBy?: PeriodicTransaction_SimulationOrderByWithRelationInput | PeriodicTransaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PeriodicTransaction_Simulations.
     */
    cursor?: PeriodicTransaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransaction_Simulations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriodicTransaction_Simulations.
     */
    distinct?: PeriodicTransaction_SimulationScalarFieldEnum | PeriodicTransaction_SimulationScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction_Simulation findMany
   */
  export type PeriodicTransaction_SimulationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter, which PeriodicTransaction_Simulations to fetch.
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriodicTransaction_Simulations to fetch.
     */
    orderBy?: PeriodicTransaction_SimulationOrderByWithRelationInput | PeriodicTransaction_SimulationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PeriodicTransaction_Simulations.
     */
    cursor?: PeriodicTransaction_SimulationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriodicTransaction_Simulations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriodicTransaction_Simulations.
     */
    skip?: number
    distinct?: PeriodicTransaction_SimulationScalarFieldEnum | PeriodicTransaction_SimulationScalarFieldEnum[]
  }

  /**
   * PeriodicTransaction_Simulation create
   */
  export type PeriodicTransaction_SimulationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to create a PeriodicTransaction_Simulation.
     */
    data: XOR<PeriodicTransaction_SimulationCreateInput, PeriodicTransaction_SimulationUncheckedCreateInput>
  }

  /**
   * PeriodicTransaction_Simulation createMany
   */
  export type PeriodicTransaction_SimulationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PeriodicTransaction_Simulations.
     */
    data: PeriodicTransaction_SimulationCreateManyInput | PeriodicTransaction_SimulationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PeriodicTransaction_Simulation createManyAndReturn
   */
  export type PeriodicTransaction_SimulationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * The data used to create many PeriodicTransaction_Simulations.
     */
    data: PeriodicTransaction_SimulationCreateManyInput | PeriodicTransaction_SimulationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PeriodicTransaction_Simulation update
   */
  export type PeriodicTransaction_SimulationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * The data needed to update a PeriodicTransaction_Simulation.
     */
    data: XOR<PeriodicTransaction_SimulationUpdateInput, PeriodicTransaction_SimulationUncheckedUpdateInput>
    /**
     * Choose, which PeriodicTransaction_Simulation to update.
     */
    where: PeriodicTransaction_SimulationWhereUniqueInput
  }

  /**
   * PeriodicTransaction_Simulation updateMany
   */
  export type PeriodicTransaction_SimulationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PeriodicTransaction_Simulations.
     */
    data: XOR<PeriodicTransaction_SimulationUpdateManyMutationInput, PeriodicTransaction_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which PeriodicTransaction_Simulations to update
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * Limit how many PeriodicTransaction_Simulations to update.
     */
    limit?: number
  }

  /**
   * PeriodicTransaction_Simulation updateManyAndReturn
   */
  export type PeriodicTransaction_SimulationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * The data used to update PeriodicTransaction_Simulations.
     */
    data: XOR<PeriodicTransaction_SimulationUpdateManyMutationInput, PeriodicTransaction_SimulationUncheckedUpdateManyInput>
    /**
     * Filter which PeriodicTransaction_Simulations to update
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * Limit how many PeriodicTransaction_Simulations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PeriodicTransaction_Simulation upsert
   */
  export type PeriodicTransaction_SimulationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * The filter to search for the PeriodicTransaction_Simulation to update in case it exists.
     */
    where: PeriodicTransaction_SimulationWhereUniqueInput
    /**
     * In case the PeriodicTransaction_Simulation found by the `where` argument doesn't exist, create a new PeriodicTransaction_Simulation with this data.
     */
    create: XOR<PeriodicTransaction_SimulationCreateInput, PeriodicTransaction_SimulationUncheckedCreateInput>
    /**
     * In case the PeriodicTransaction_Simulation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PeriodicTransaction_SimulationUpdateInput, PeriodicTransaction_SimulationUncheckedUpdateInput>
  }

  /**
   * PeriodicTransaction_Simulation delete
   */
  export type PeriodicTransaction_SimulationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
    /**
     * Filter which PeriodicTransaction_Simulation to delete.
     */
    where: PeriodicTransaction_SimulationWhereUniqueInput
  }

  /**
   * PeriodicTransaction_Simulation deleteMany
   */
  export type PeriodicTransaction_SimulationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PeriodicTransaction_Simulations to delete
     */
    where?: PeriodicTransaction_SimulationWhereInput
    /**
     * Limit how many PeriodicTransaction_Simulations to delete.
     */
    limit?: number
  }

  /**
   * PeriodicTransaction_Simulation without action
   */
  export type PeriodicTransaction_SimulationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriodicTransaction_Simulation
     */
    select?: PeriodicTransaction_SimulationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriodicTransaction_Simulation
     */
    omit?: PeriodicTransaction_SimulationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PeriodicTransaction_SimulationInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    birth_date: 'birth_date'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SimulationScalarFieldEnum: {
    id: 'id',
    name: 'name',
    start_date: 'start_date',
    type: 'type',
    parentId: 'parentId',
    userId: 'userId'
  };

  export type SimulationScalarFieldEnum = (typeof SimulationScalarFieldEnum)[keyof typeof SimulationScalarFieldEnum]


  export const LiquidAssetScalarFieldEnum: {
    id: 'id',
    name: 'name',
    value: 'value',
    date: 'date'
  };

  export type LiquidAssetScalarFieldEnum = (typeof LiquidAssetScalarFieldEnum)[keyof typeof LiquidAssetScalarFieldEnum]


  export const PropertyScalarFieldEnum: {
    id: 'id',
    name: 'name',
    value: 'value',
    date: 'date',
    financingId: 'financingId'
  };

  export type PropertyScalarFieldEnum = (typeof PropertyScalarFieldEnum)[keyof typeof PropertyScalarFieldEnum]


  export const PropertyFinancingScalarFieldEnum: {
    id: 'id',
    totalValue: 'totalValue',
    installments: 'installments',
    interest: 'interest',
    downPayment: 'downPayment'
  };

  export type PropertyFinancingScalarFieldEnum = (typeof PropertyFinancingScalarFieldEnum)[keyof typeof PropertyFinancingScalarFieldEnum]


  export const TransactionScalarFieldEnum: {
    id: 'id',
    type: 'type',
    value: 'value',
    date: 'date'
  };

  export type TransactionScalarFieldEnum = (typeof TransactionScalarFieldEnum)[keyof typeof TransactionScalarFieldEnum]


  export const PeriodicTransactionScalarFieldEnum: {
    id: 'id',
    frequency: 'frequency',
    start_date: 'start_date',
    end_date: 'end_date',
    transactionId: 'transactionId'
  };

  export type PeriodicTransactionScalarFieldEnum = (typeof PeriodicTransactionScalarFieldEnum)[keyof typeof PeriodicTransactionScalarFieldEnum]


  export const InsuranceScalarFieldEnum: {
    id: 'id',
    name: 'name',
    type: 'type',
    premium: 'premium',
    insured_value: 'insured_value',
    start_date: 'start_date',
    end_date: 'end_date'
  };

  export type InsuranceScalarFieldEnum = (typeof InsuranceScalarFieldEnum)[keyof typeof InsuranceScalarFieldEnum]


  export const Insurance_SimulationScalarFieldEnum: {
    simulationId: 'simulationId',
    insuranceId: 'insuranceId'
  };

  export type Insurance_SimulationScalarFieldEnum = (typeof Insurance_SimulationScalarFieldEnum)[keyof typeof Insurance_SimulationScalarFieldEnum]


  export const Transaction_SimulationScalarFieldEnum: {
    simulationId: 'simulationId',
    transactionId: 'transactionId'
  };

  export type Transaction_SimulationScalarFieldEnum = (typeof Transaction_SimulationScalarFieldEnum)[keyof typeof Transaction_SimulationScalarFieldEnum]


  export const LiquidAsset_SimulationScalarFieldEnum: {
    simulationId: 'simulationId',
    liquidAssetId: 'liquidAssetId'
  };

  export type LiquidAsset_SimulationScalarFieldEnum = (typeof LiquidAsset_SimulationScalarFieldEnum)[keyof typeof LiquidAsset_SimulationScalarFieldEnum]


  export const Property_SimulationScalarFieldEnum: {
    simulationId: 'simulationId',
    propertyId: 'propertyId'
  };

  export type Property_SimulationScalarFieldEnum = (typeof Property_SimulationScalarFieldEnum)[keyof typeof Property_SimulationScalarFieldEnum]


  export const PeriodicTransaction_SimulationScalarFieldEnum: {
    simulationId: 'simulationId',
    periodicTransactionId: 'periodicTransactionId'
  };

  export type PeriodicTransaction_SimulationScalarFieldEnum = (typeof PeriodicTransaction_SimulationScalarFieldEnum)[keyof typeof PeriodicTransaction_SimulationScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SimulationType'
   */
  export type EnumSimulationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SimulationType'>
    


  /**
   * Reference to a field of type 'SimulationType[]'
   */
  export type ListEnumSimulationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SimulationType[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'TransactionType'
   */
  export type EnumTransactionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransactionType'>
    


  /**
   * Reference to a field of type 'TransactionType[]'
   */
  export type ListEnumTransactionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TransactionType[]'>
    


  /**
   * Reference to a field of type 'Frequency'
   */
  export type EnumFrequencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Frequency'>
    


  /**
   * Reference to a field of type 'Frequency[]'
   */
  export type ListEnumFrequencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Frequency[]'>
    


  /**
   * Reference to a field of type 'InsuranceType'
   */
  export type EnumInsuranceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InsuranceType'>
    


  /**
   * Reference to a field of type 'InsuranceType[]'
   */
  export type ListEnumInsuranceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InsuranceType[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    name?: StringFilter<"User"> | string
    birth_date?: DateTimeFilter<"User"> | Date | string
    simulations?: SimulationListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    birth_date?: SortOrder
    simulations?: SimulationOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    birth_date?: DateTimeFilter<"User"> | Date | string
    simulations?: SimulationListRelationFilter
  }, "id">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    birth_date?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    name?: StringWithAggregatesFilter<"User"> | string
    birth_date?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SimulationWhereInput = {
    AND?: SimulationWhereInput | SimulationWhereInput[]
    OR?: SimulationWhereInput[]
    NOT?: SimulationWhereInput | SimulationWhereInput[]
    id?: IntFilter<"Simulation"> | number
    name?: StringFilter<"Simulation"> | string
    start_date?: DateTimeFilter<"Simulation"> | Date | string
    type?: EnumSimulationTypeFilter<"Simulation"> | $Enums.SimulationType
    parentId?: IntNullableFilter<"Simulation"> | number | null
    userId?: IntFilter<"Simulation"> | number
    parent?: XOR<SimulationNullableScalarRelationFilter, SimulationWhereInput> | null
    children?: SimulationListRelationFilter
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    liquidAssets?: LiquidAsset_SimulationListRelationFilter
    properties?: Property_SimulationListRelationFilter
    transactions?: Transaction_SimulationListRelationFilter
    insurances?: Insurance_SimulationListRelationFilter
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationListRelationFilter
  }

  export type SimulationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    type?: SortOrder
    parentId?: SortOrderInput | SortOrder
    userId?: SortOrder
    parent?: SimulationOrderByWithRelationInput
    children?: SimulationOrderByRelationAggregateInput
    user?: UserOrderByWithRelationInput
    liquidAssets?: LiquidAsset_SimulationOrderByRelationAggregateInput
    properties?: Property_SimulationOrderByRelationAggregateInput
    transactions?: Transaction_SimulationOrderByRelationAggregateInput
    insurances?: Insurance_SimulationOrderByRelationAggregateInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationOrderByRelationAggregateInput
  }

  export type SimulationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SimulationWhereInput | SimulationWhereInput[]
    OR?: SimulationWhereInput[]
    NOT?: SimulationWhereInput | SimulationWhereInput[]
    name?: StringFilter<"Simulation"> | string
    start_date?: DateTimeFilter<"Simulation"> | Date | string
    type?: EnumSimulationTypeFilter<"Simulation"> | $Enums.SimulationType
    parentId?: IntNullableFilter<"Simulation"> | number | null
    userId?: IntFilter<"Simulation"> | number
    parent?: XOR<SimulationNullableScalarRelationFilter, SimulationWhereInput> | null
    children?: SimulationListRelationFilter
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    liquidAssets?: LiquidAsset_SimulationListRelationFilter
    properties?: Property_SimulationListRelationFilter
    transactions?: Transaction_SimulationListRelationFilter
    insurances?: Insurance_SimulationListRelationFilter
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationListRelationFilter
  }, "id">

  export type SimulationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    type?: SortOrder
    parentId?: SortOrderInput | SortOrder
    userId?: SortOrder
    _count?: SimulationCountOrderByAggregateInput
    _avg?: SimulationAvgOrderByAggregateInput
    _max?: SimulationMaxOrderByAggregateInput
    _min?: SimulationMinOrderByAggregateInput
    _sum?: SimulationSumOrderByAggregateInput
  }

  export type SimulationScalarWhereWithAggregatesInput = {
    AND?: SimulationScalarWhereWithAggregatesInput | SimulationScalarWhereWithAggregatesInput[]
    OR?: SimulationScalarWhereWithAggregatesInput[]
    NOT?: SimulationScalarWhereWithAggregatesInput | SimulationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Simulation"> | number
    name?: StringWithAggregatesFilter<"Simulation"> | string
    start_date?: DateTimeWithAggregatesFilter<"Simulation"> | Date | string
    type?: EnumSimulationTypeWithAggregatesFilter<"Simulation"> | $Enums.SimulationType
    parentId?: IntNullableWithAggregatesFilter<"Simulation"> | number | null
    userId?: IntWithAggregatesFilter<"Simulation"> | number
  }

  export type LiquidAssetWhereInput = {
    AND?: LiquidAssetWhereInput | LiquidAssetWhereInput[]
    OR?: LiquidAssetWhereInput[]
    NOT?: LiquidAssetWhereInput | LiquidAssetWhereInput[]
    id?: IntFilter<"LiquidAsset"> | number
    name?: StringFilter<"LiquidAsset"> | string
    value?: DecimalFilter<"LiquidAsset"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"LiquidAsset"> | Date | string
    simulations?: LiquidAsset_SimulationListRelationFilter
  }

  export type LiquidAssetOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    simulations?: LiquidAsset_SimulationOrderByRelationAggregateInput
  }

  export type LiquidAssetWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: LiquidAssetWhereInput | LiquidAssetWhereInput[]
    OR?: LiquidAssetWhereInput[]
    NOT?: LiquidAssetWhereInput | LiquidAssetWhereInput[]
    name?: StringFilter<"LiquidAsset"> | string
    value?: DecimalFilter<"LiquidAsset"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"LiquidAsset"> | Date | string
    simulations?: LiquidAsset_SimulationListRelationFilter
  }, "id">

  export type LiquidAssetOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    _count?: LiquidAssetCountOrderByAggregateInput
    _avg?: LiquidAssetAvgOrderByAggregateInput
    _max?: LiquidAssetMaxOrderByAggregateInput
    _min?: LiquidAssetMinOrderByAggregateInput
    _sum?: LiquidAssetSumOrderByAggregateInput
  }

  export type LiquidAssetScalarWhereWithAggregatesInput = {
    AND?: LiquidAssetScalarWhereWithAggregatesInput | LiquidAssetScalarWhereWithAggregatesInput[]
    OR?: LiquidAssetScalarWhereWithAggregatesInput[]
    NOT?: LiquidAssetScalarWhereWithAggregatesInput | LiquidAssetScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"LiquidAsset"> | number
    name?: StringWithAggregatesFilter<"LiquidAsset"> | string
    value?: DecimalWithAggregatesFilter<"LiquidAsset"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeWithAggregatesFilter<"LiquidAsset"> | Date | string
  }

  export type PropertyWhereInput = {
    AND?: PropertyWhereInput | PropertyWhereInput[]
    OR?: PropertyWhereInput[]
    NOT?: PropertyWhereInput | PropertyWhereInput[]
    id?: IntFilter<"Property"> | number
    name?: StringFilter<"Property"> | string
    value?: DecimalFilter<"Property"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"Property"> | Date | string
    financingId?: IntNullableFilter<"Property"> | number | null
    financing?: XOR<PropertyFinancingNullableScalarRelationFilter, PropertyFinancingWhereInput> | null
    simulations?: Property_SimulationListRelationFilter
  }

  export type PropertyOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    financingId?: SortOrderInput | SortOrder
    financing?: PropertyFinancingOrderByWithRelationInput
    simulations?: Property_SimulationOrderByRelationAggregateInput
  }

  export type PropertyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    financingId?: number
    AND?: PropertyWhereInput | PropertyWhereInput[]
    OR?: PropertyWhereInput[]
    NOT?: PropertyWhereInput | PropertyWhereInput[]
    name?: StringFilter<"Property"> | string
    value?: DecimalFilter<"Property"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"Property"> | Date | string
    financing?: XOR<PropertyFinancingNullableScalarRelationFilter, PropertyFinancingWhereInput> | null
    simulations?: Property_SimulationListRelationFilter
  }, "id" | "financingId">

  export type PropertyOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    financingId?: SortOrderInput | SortOrder
    _count?: PropertyCountOrderByAggregateInput
    _avg?: PropertyAvgOrderByAggregateInput
    _max?: PropertyMaxOrderByAggregateInput
    _min?: PropertyMinOrderByAggregateInput
    _sum?: PropertySumOrderByAggregateInput
  }

  export type PropertyScalarWhereWithAggregatesInput = {
    AND?: PropertyScalarWhereWithAggregatesInput | PropertyScalarWhereWithAggregatesInput[]
    OR?: PropertyScalarWhereWithAggregatesInput[]
    NOT?: PropertyScalarWhereWithAggregatesInput | PropertyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Property"> | number
    name?: StringWithAggregatesFilter<"Property"> | string
    value?: DecimalWithAggregatesFilter<"Property"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeWithAggregatesFilter<"Property"> | Date | string
    financingId?: IntNullableWithAggregatesFilter<"Property"> | number | null
  }

  export type PropertyFinancingWhereInput = {
    AND?: PropertyFinancingWhereInput | PropertyFinancingWhereInput[]
    OR?: PropertyFinancingWhereInput[]
    NOT?: PropertyFinancingWhereInput | PropertyFinancingWhereInput[]
    id?: IntFilter<"PropertyFinancing"> | number
    totalValue?: DecimalFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    installments?: IntFilter<"PropertyFinancing"> | number
    interest?: DecimalFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    property?: XOR<PropertyNullableScalarRelationFilter, PropertyWhereInput> | null
  }

  export type PropertyFinancingOrderByWithRelationInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
    property?: PropertyOrderByWithRelationInput
  }

  export type PropertyFinancingWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PropertyFinancingWhereInput | PropertyFinancingWhereInput[]
    OR?: PropertyFinancingWhereInput[]
    NOT?: PropertyFinancingWhereInput | PropertyFinancingWhereInput[]
    totalValue?: DecimalFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    installments?: IntFilter<"PropertyFinancing"> | number
    interest?: DecimalFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    property?: XOR<PropertyNullableScalarRelationFilter, PropertyWhereInput> | null
  }, "id">

  export type PropertyFinancingOrderByWithAggregationInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
    _count?: PropertyFinancingCountOrderByAggregateInput
    _avg?: PropertyFinancingAvgOrderByAggregateInput
    _max?: PropertyFinancingMaxOrderByAggregateInput
    _min?: PropertyFinancingMinOrderByAggregateInput
    _sum?: PropertyFinancingSumOrderByAggregateInput
  }

  export type PropertyFinancingScalarWhereWithAggregatesInput = {
    AND?: PropertyFinancingScalarWhereWithAggregatesInput | PropertyFinancingScalarWhereWithAggregatesInput[]
    OR?: PropertyFinancingScalarWhereWithAggregatesInput[]
    NOT?: PropertyFinancingScalarWhereWithAggregatesInput | PropertyFinancingScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PropertyFinancing"> | number
    totalValue?: DecimalWithAggregatesFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    installments?: IntWithAggregatesFilter<"PropertyFinancing"> | number
    interest?: DecimalWithAggregatesFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalWithAggregatesFilter<"PropertyFinancing"> | Decimal | DecimalJsLike | number | string
  }

  export type TransactionWhereInput = {
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    id?: IntFilter<"Transaction"> | number
    type?: EnumTransactionTypeFilter<"Transaction"> | $Enums.TransactionType
    value?: DecimalFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"Transaction"> | Date | string
    period_data?: XOR<PeriodicTransactionNullableScalarRelationFilter, PeriodicTransactionWhereInput> | null
    simulations?: Transaction_SimulationListRelationFilter
  }

  export type TransactionOrderByWithRelationInput = {
    id?: SortOrder
    type?: SortOrder
    value?: SortOrder
    date?: SortOrder
    period_data?: PeriodicTransactionOrderByWithRelationInput
    simulations?: Transaction_SimulationOrderByRelationAggregateInput
  }

  export type TransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    type?: EnumTransactionTypeFilter<"Transaction"> | $Enums.TransactionType
    value?: DecimalFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeFilter<"Transaction"> | Date | string
    period_data?: XOR<PeriodicTransactionNullableScalarRelationFilter, PeriodicTransactionWhereInput> | null
    simulations?: Transaction_SimulationListRelationFilter
  }, "id">

  export type TransactionOrderByWithAggregationInput = {
    id?: SortOrder
    type?: SortOrder
    value?: SortOrder
    date?: SortOrder
    _count?: TransactionCountOrderByAggregateInput
    _avg?: TransactionAvgOrderByAggregateInput
    _max?: TransactionMaxOrderByAggregateInput
    _min?: TransactionMinOrderByAggregateInput
    _sum?: TransactionSumOrderByAggregateInput
  }

  export type TransactionScalarWhereWithAggregatesInput = {
    AND?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    OR?: TransactionScalarWhereWithAggregatesInput[]
    NOT?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Transaction"> | number
    type?: EnumTransactionTypeWithAggregatesFilter<"Transaction"> | $Enums.TransactionType
    value?: DecimalWithAggregatesFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    date?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
  }

  export type PeriodicTransactionWhereInput = {
    AND?: PeriodicTransactionWhereInput | PeriodicTransactionWhereInput[]
    OR?: PeriodicTransactionWhereInput[]
    NOT?: PeriodicTransactionWhereInput | PeriodicTransactionWhereInput[]
    id?: IntFilter<"PeriodicTransaction"> | number
    frequency?: EnumFrequencyFilter<"PeriodicTransaction"> | $Enums.Frequency
    start_date?: DateTimeFilter<"PeriodicTransaction"> | Date | string
    end_date?: DateTimeNullableFilter<"PeriodicTransaction"> | Date | string | null
    transactionId?: IntFilter<"PeriodicTransaction"> | number
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationListRelationFilter
  }

  export type PeriodicTransactionOrderByWithRelationInput = {
    id?: SortOrder
    frequency?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrderInput | SortOrder
    transactionId?: SortOrder
    transaction?: TransactionOrderByWithRelationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationOrderByRelationAggregateInput
  }

  export type PeriodicTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    transactionId?: number
    AND?: PeriodicTransactionWhereInput | PeriodicTransactionWhereInput[]
    OR?: PeriodicTransactionWhereInput[]
    NOT?: PeriodicTransactionWhereInput | PeriodicTransactionWhereInput[]
    frequency?: EnumFrequencyFilter<"PeriodicTransaction"> | $Enums.Frequency
    start_date?: DateTimeFilter<"PeriodicTransaction"> | Date | string
    end_date?: DateTimeNullableFilter<"PeriodicTransaction"> | Date | string | null
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationListRelationFilter
  }, "id" | "transactionId">

  export type PeriodicTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    frequency?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrderInput | SortOrder
    transactionId?: SortOrder
    _count?: PeriodicTransactionCountOrderByAggregateInput
    _avg?: PeriodicTransactionAvgOrderByAggregateInput
    _max?: PeriodicTransactionMaxOrderByAggregateInput
    _min?: PeriodicTransactionMinOrderByAggregateInput
    _sum?: PeriodicTransactionSumOrderByAggregateInput
  }

  export type PeriodicTransactionScalarWhereWithAggregatesInput = {
    AND?: PeriodicTransactionScalarWhereWithAggregatesInput | PeriodicTransactionScalarWhereWithAggregatesInput[]
    OR?: PeriodicTransactionScalarWhereWithAggregatesInput[]
    NOT?: PeriodicTransactionScalarWhereWithAggregatesInput | PeriodicTransactionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PeriodicTransaction"> | number
    frequency?: EnumFrequencyWithAggregatesFilter<"PeriodicTransaction"> | $Enums.Frequency
    start_date?: DateTimeWithAggregatesFilter<"PeriodicTransaction"> | Date | string
    end_date?: DateTimeNullableWithAggregatesFilter<"PeriodicTransaction"> | Date | string | null
    transactionId?: IntWithAggregatesFilter<"PeriodicTransaction"> | number
  }

  export type InsuranceWhereInput = {
    AND?: InsuranceWhereInput | InsuranceWhereInput[]
    OR?: InsuranceWhereInput[]
    NOT?: InsuranceWhereInput | InsuranceWhereInput[]
    id?: IntFilter<"Insurance"> | number
    name?: StringFilter<"Insurance"> | string
    type?: EnumInsuranceTypeFilter<"Insurance"> | $Enums.InsuranceType
    premium?: DecimalFilter<"Insurance"> | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFilter<"Insurance"> | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFilter<"Insurance"> | Date | string
    end_date?: DateTimeNullableFilter<"Insurance"> | Date | string | null
    simulations?: Insurance_SimulationListRelationFilter
  }

  export type InsuranceOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrderInput | SortOrder
    simulations?: Insurance_SimulationOrderByRelationAggregateInput
  }

  export type InsuranceWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: InsuranceWhereInput | InsuranceWhereInput[]
    OR?: InsuranceWhereInput[]
    NOT?: InsuranceWhereInput | InsuranceWhereInput[]
    name?: StringFilter<"Insurance"> | string
    type?: EnumInsuranceTypeFilter<"Insurance"> | $Enums.InsuranceType
    premium?: DecimalFilter<"Insurance"> | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFilter<"Insurance"> | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFilter<"Insurance"> | Date | string
    end_date?: DateTimeNullableFilter<"Insurance"> | Date | string | null
    simulations?: Insurance_SimulationListRelationFilter
  }, "id">

  export type InsuranceOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrderInput | SortOrder
    _count?: InsuranceCountOrderByAggregateInput
    _avg?: InsuranceAvgOrderByAggregateInput
    _max?: InsuranceMaxOrderByAggregateInput
    _min?: InsuranceMinOrderByAggregateInput
    _sum?: InsuranceSumOrderByAggregateInput
  }

  export type InsuranceScalarWhereWithAggregatesInput = {
    AND?: InsuranceScalarWhereWithAggregatesInput | InsuranceScalarWhereWithAggregatesInput[]
    OR?: InsuranceScalarWhereWithAggregatesInput[]
    NOT?: InsuranceScalarWhereWithAggregatesInput | InsuranceScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Insurance"> | number
    name?: StringWithAggregatesFilter<"Insurance"> | string
    type?: EnumInsuranceTypeWithAggregatesFilter<"Insurance"> | $Enums.InsuranceType
    premium?: DecimalWithAggregatesFilter<"Insurance"> | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalWithAggregatesFilter<"Insurance"> | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeWithAggregatesFilter<"Insurance"> | Date | string
    end_date?: DateTimeNullableWithAggregatesFilter<"Insurance"> | Date | string | null
  }

  export type Insurance_SimulationWhereInput = {
    AND?: Insurance_SimulationWhereInput | Insurance_SimulationWhereInput[]
    OR?: Insurance_SimulationWhereInput[]
    NOT?: Insurance_SimulationWhereInput | Insurance_SimulationWhereInput[]
    simulationId?: IntFilter<"Insurance_Simulation"> | number
    insuranceId?: IntFilter<"Insurance_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    insurance?: XOR<InsuranceScalarRelationFilter, InsuranceWhereInput>
  }

  export type Insurance_SimulationOrderByWithRelationInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
    simulation?: SimulationOrderByWithRelationInput
    insurance?: InsuranceOrderByWithRelationInput
  }

  export type Insurance_SimulationWhereUniqueInput = Prisma.AtLeast<{
    simulationId_insuranceId?: Insurance_SimulationSimulationIdInsuranceIdCompoundUniqueInput
    AND?: Insurance_SimulationWhereInput | Insurance_SimulationWhereInput[]
    OR?: Insurance_SimulationWhereInput[]
    NOT?: Insurance_SimulationWhereInput | Insurance_SimulationWhereInput[]
    simulationId?: IntFilter<"Insurance_Simulation"> | number
    insuranceId?: IntFilter<"Insurance_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    insurance?: XOR<InsuranceScalarRelationFilter, InsuranceWhereInput>
  }, "simulationId_insuranceId">

  export type Insurance_SimulationOrderByWithAggregationInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
    _count?: Insurance_SimulationCountOrderByAggregateInput
    _avg?: Insurance_SimulationAvgOrderByAggregateInput
    _max?: Insurance_SimulationMaxOrderByAggregateInput
    _min?: Insurance_SimulationMinOrderByAggregateInput
    _sum?: Insurance_SimulationSumOrderByAggregateInput
  }

  export type Insurance_SimulationScalarWhereWithAggregatesInput = {
    AND?: Insurance_SimulationScalarWhereWithAggregatesInput | Insurance_SimulationScalarWhereWithAggregatesInput[]
    OR?: Insurance_SimulationScalarWhereWithAggregatesInput[]
    NOT?: Insurance_SimulationScalarWhereWithAggregatesInput | Insurance_SimulationScalarWhereWithAggregatesInput[]
    simulationId?: IntWithAggregatesFilter<"Insurance_Simulation"> | number
    insuranceId?: IntWithAggregatesFilter<"Insurance_Simulation"> | number
  }

  export type Transaction_SimulationWhereInput = {
    AND?: Transaction_SimulationWhereInput | Transaction_SimulationWhereInput[]
    OR?: Transaction_SimulationWhereInput[]
    NOT?: Transaction_SimulationWhereInput | Transaction_SimulationWhereInput[]
    simulationId?: IntFilter<"Transaction_Simulation"> | number
    transactionId?: IntFilter<"Transaction_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }

  export type Transaction_SimulationOrderByWithRelationInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
    simulation?: SimulationOrderByWithRelationInput
    transaction?: TransactionOrderByWithRelationInput
  }

  export type Transaction_SimulationWhereUniqueInput = Prisma.AtLeast<{
    simulationId_transactionId?: Transaction_SimulationSimulationIdTransactionIdCompoundUniqueInput
    AND?: Transaction_SimulationWhereInput | Transaction_SimulationWhereInput[]
    OR?: Transaction_SimulationWhereInput[]
    NOT?: Transaction_SimulationWhereInput | Transaction_SimulationWhereInput[]
    simulationId?: IntFilter<"Transaction_Simulation"> | number
    transactionId?: IntFilter<"Transaction_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    transaction?: XOR<TransactionScalarRelationFilter, TransactionWhereInput>
  }, "simulationId_transactionId">

  export type Transaction_SimulationOrderByWithAggregationInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
    _count?: Transaction_SimulationCountOrderByAggregateInput
    _avg?: Transaction_SimulationAvgOrderByAggregateInput
    _max?: Transaction_SimulationMaxOrderByAggregateInput
    _min?: Transaction_SimulationMinOrderByAggregateInput
    _sum?: Transaction_SimulationSumOrderByAggregateInput
  }

  export type Transaction_SimulationScalarWhereWithAggregatesInput = {
    AND?: Transaction_SimulationScalarWhereWithAggregatesInput | Transaction_SimulationScalarWhereWithAggregatesInput[]
    OR?: Transaction_SimulationScalarWhereWithAggregatesInput[]
    NOT?: Transaction_SimulationScalarWhereWithAggregatesInput | Transaction_SimulationScalarWhereWithAggregatesInput[]
    simulationId?: IntWithAggregatesFilter<"Transaction_Simulation"> | number
    transactionId?: IntWithAggregatesFilter<"Transaction_Simulation"> | number
  }

  export type LiquidAsset_SimulationWhereInput = {
    AND?: LiquidAsset_SimulationWhereInput | LiquidAsset_SimulationWhereInput[]
    OR?: LiquidAsset_SimulationWhereInput[]
    NOT?: LiquidAsset_SimulationWhereInput | LiquidAsset_SimulationWhereInput[]
    simulationId?: IntFilter<"LiquidAsset_Simulation"> | number
    liquidAssetId?: IntFilter<"LiquidAsset_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    asset?: XOR<LiquidAssetScalarRelationFilter, LiquidAssetWhereInput>
  }

  export type LiquidAsset_SimulationOrderByWithRelationInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
    simulation?: SimulationOrderByWithRelationInput
    asset?: LiquidAssetOrderByWithRelationInput
  }

  export type LiquidAsset_SimulationWhereUniqueInput = Prisma.AtLeast<{
    simulationId_liquidAssetId?: LiquidAsset_SimulationSimulationIdLiquidAssetIdCompoundUniqueInput
    AND?: LiquidAsset_SimulationWhereInput | LiquidAsset_SimulationWhereInput[]
    OR?: LiquidAsset_SimulationWhereInput[]
    NOT?: LiquidAsset_SimulationWhereInput | LiquidAsset_SimulationWhereInput[]
    simulationId?: IntFilter<"LiquidAsset_Simulation"> | number
    liquidAssetId?: IntFilter<"LiquidAsset_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    asset?: XOR<LiquidAssetScalarRelationFilter, LiquidAssetWhereInput>
  }, "simulationId_liquidAssetId">

  export type LiquidAsset_SimulationOrderByWithAggregationInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
    _count?: LiquidAsset_SimulationCountOrderByAggregateInput
    _avg?: LiquidAsset_SimulationAvgOrderByAggregateInput
    _max?: LiquidAsset_SimulationMaxOrderByAggregateInput
    _min?: LiquidAsset_SimulationMinOrderByAggregateInput
    _sum?: LiquidAsset_SimulationSumOrderByAggregateInput
  }

  export type LiquidAsset_SimulationScalarWhereWithAggregatesInput = {
    AND?: LiquidAsset_SimulationScalarWhereWithAggregatesInput | LiquidAsset_SimulationScalarWhereWithAggregatesInput[]
    OR?: LiquidAsset_SimulationScalarWhereWithAggregatesInput[]
    NOT?: LiquidAsset_SimulationScalarWhereWithAggregatesInput | LiquidAsset_SimulationScalarWhereWithAggregatesInput[]
    simulationId?: IntWithAggregatesFilter<"LiquidAsset_Simulation"> | number
    liquidAssetId?: IntWithAggregatesFilter<"LiquidAsset_Simulation"> | number
  }

  export type Property_SimulationWhereInput = {
    AND?: Property_SimulationWhereInput | Property_SimulationWhereInput[]
    OR?: Property_SimulationWhereInput[]
    NOT?: Property_SimulationWhereInput | Property_SimulationWhereInput[]
    simulationId?: IntFilter<"Property_Simulation"> | number
    propertyId?: IntFilter<"Property_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    property?: XOR<PropertyScalarRelationFilter, PropertyWhereInput>
  }

  export type Property_SimulationOrderByWithRelationInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
    simulation?: SimulationOrderByWithRelationInput
    property?: PropertyOrderByWithRelationInput
  }

  export type Property_SimulationWhereUniqueInput = Prisma.AtLeast<{
    simulationId_propertyId?: Property_SimulationSimulationIdPropertyIdCompoundUniqueInput
    AND?: Property_SimulationWhereInput | Property_SimulationWhereInput[]
    OR?: Property_SimulationWhereInput[]
    NOT?: Property_SimulationWhereInput | Property_SimulationWhereInput[]
    simulationId?: IntFilter<"Property_Simulation"> | number
    propertyId?: IntFilter<"Property_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    property?: XOR<PropertyScalarRelationFilter, PropertyWhereInput>
  }, "simulationId_propertyId">

  export type Property_SimulationOrderByWithAggregationInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
    _count?: Property_SimulationCountOrderByAggregateInput
    _avg?: Property_SimulationAvgOrderByAggregateInput
    _max?: Property_SimulationMaxOrderByAggregateInput
    _min?: Property_SimulationMinOrderByAggregateInput
    _sum?: Property_SimulationSumOrderByAggregateInput
  }

  export type Property_SimulationScalarWhereWithAggregatesInput = {
    AND?: Property_SimulationScalarWhereWithAggregatesInput | Property_SimulationScalarWhereWithAggregatesInput[]
    OR?: Property_SimulationScalarWhereWithAggregatesInput[]
    NOT?: Property_SimulationScalarWhereWithAggregatesInput | Property_SimulationScalarWhereWithAggregatesInput[]
    simulationId?: IntWithAggregatesFilter<"Property_Simulation"> | number
    propertyId?: IntWithAggregatesFilter<"Property_Simulation"> | number
  }

  export type PeriodicTransaction_SimulationWhereInput = {
    AND?: PeriodicTransaction_SimulationWhereInput | PeriodicTransaction_SimulationWhereInput[]
    OR?: PeriodicTransaction_SimulationWhereInput[]
    NOT?: PeriodicTransaction_SimulationWhereInput | PeriodicTransaction_SimulationWhereInput[]
    simulationId?: IntFilter<"PeriodicTransaction_Simulation"> | number
    periodicTransactionId?: IntFilter<"PeriodicTransaction_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    periodicTransaction?: XOR<PeriodicTransactionScalarRelationFilter, PeriodicTransactionWhereInput>
  }

  export type PeriodicTransaction_SimulationOrderByWithRelationInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
    simulation?: SimulationOrderByWithRelationInput
    periodicTransaction?: PeriodicTransactionOrderByWithRelationInput
  }

  export type PeriodicTransaction_SimulationWhereUniqueInput = Prisma.AtLeast<{
    simulationId_periodicTransactionId?: PeriodicTransaction_SimulationSimulationIdPeriodicTransactionIdCompoundUniqueInput
    AND?: PeriodicTransaction_SimulationWhereInput | PeriodicTransaction_SimulationWhereInput[]
    OR?: PeriodicTransaction_SimulationWhereInput[]
    NOT?: PeriodicTransaction_SimulationWhereInput | PeriodicTransaction_SimulationWhereInput[]
    simulationId?: IntFilter<"PeriodicTransaction_Simulation"> | number
    periodicTransactionId?: IntFilter<"PeriodicTransaction_Simulation"> | number
    simulation?: XOR<SimulationScalarRelationFilter, SimulationWhereInput>
    periodicTransaction?: XOR<PeriodicTransactionScalarRelationFilter, PeriodicTransactionWhereInput>
  }, "simulationId_periodicTransactionId">

  export type PeriodicTransaction_SimulationOrderByWithAggregationInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
    _count?: PeriodicTransaction_SimulationCountOrderByAggregateInput
    _avg?: PeriodicTransaction_SimulationAvgOrderByAggregateInput
    _max?: PeriodicTransaction_SimulationMaxOrderByAggregateInput
    _min?: PeriodicTransaction_SimulationMinOrderByAggregateInput
    _sum?: PeriodicTransaction_SimulationSumOrderByAggregateInput
  }

  export type PeriodicTransaction_SimulationScalarWhereWithAggregatesInput = {
    AND?: PeriodicTransaction_SimulationScalarWhereWithAggregatesInput | PeriodicTransaction_SimulationScalarWhereWithAggregatesInput[]
    OR?: PeriodicTransaction_SimulationScalarWhereWithAggregatesInput[]
    NOT?: PeriodicTransaction_SimulationScalarWhereWithAggregatesInput | PeriodicTransaction_SimulationScalarWhereWithAggregatesInput[]
    simulationId?: IntWithAggregatesFilter<"PeriodicTransaction_Simulation"> | number
    periodicTransactionId?: IntWithAggregatesFilter<"PeriodicTransaction_Simulation"> | number
  }

  export type UserCreateInput = {
    name: string
    birth_date: Date | string
    simulations?: SimulationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    name: string
    birth_date: Date | string
    simulations?: SimulationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    birth_date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: SimulationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    birth_date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: SimulationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    name: string
    birth_date: Date | string
  }

  export type UserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    birth_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    birth_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SimulationCreateInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationCreateManyInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
  }

  export type SimulationUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
  }

  export type SimulationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAssetCreateInput = {
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    simulations?: LiquidAsset_SimulationCreateNestedManyWithoutAssetInput
  }

  export type LiquidAssetUncheckedCreateInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    simulations?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutAssetInput
  }

  export type LiquidAssetUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: LiquidAsset_SimulationUpdateManyWithoutAssetNestedInput
  }

  export type LiquidAssetUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: LiquidAsset_SimulationUncheckedUpdateManyWithoutAssetNestedInput
  }

  export type LiquidAssetCreateManyInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
  }

  export type LiquidAssetUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LiquidAssetUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PropertyCreateInput = {
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    financing?: PropertyFinancingCreateNestedOneWithoutPropertyInput
    simulations?: Property_SimulationCreateNestedManyWithoutPropertyInput
  }

  export type PropertyUncheckedCreateInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    financingId?: number | null
    simulations?: Property_SimulationUncheckedCreateNestedManyWithoutPropertyInput
  }

  export type PropertyUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    financing?: PropertyFinancingUpdateOneWithoutPropertyNestedInput
    simulations?: Property_SimulationUpdateManyWithoutPropertyNestedInput
  }

  export type PropertyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    financingId?: NullableIntFieldUpdateOperationsInput | number | null
    simulations?: Property_SimulationUncheckedUpdateManyWithoutPropertyNestedInput
  }

  export type PropertyCreateManyInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    financingId?: number | null
  }

  export type PropertyUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PropertyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    financingId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type PropertyFinancingCreateInput = {
    totalValue: Decimal | DecimalJsLike | number | string
    installments: number
    interest: Decimal | DecimalJsLike | number | string
    downPayment: Decimal | DecimalJsLike | number | string
    property?: PropertyCreateNestedOneWithoutFinancingInput
  }

  export type PropertyFinancingUncheckedCreateInput = {
    id?: number
    totalValue: Decimal | DecimalJsLike | number | string
    installments: number
    interest: Decimal | DecimalJsLike | number | string
    downPayment: Decimal | DecimalJsLike | number | string
    property?: PropertyUncheckedCreateNestedOneWithoutFinancingInput
  }

  export type PropertyFinancingUpdateInput = {
    totalValue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    installments?: IntFieldUpdateOperationsInput | number
    interest?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    property?: PropertyUpdateOneWithoutFinancingNestedInput
  }

  export type PropertyFinancingUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    totalValue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    installments?: IntFieldUpdateOperationsInput | number
    interest?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    property?: PropertyUncheckedUpdateOneWithoutFinancingNestedInput
  }

  export type PropertyFinancingCreateManyInput = {
    id?: number
    totalValue: Decimal | DecimalJsLike | number | string
    installments: number
    interest: Decimal | DecimalJsLike | number | string
    downPayment: Decimal | DecimalJsLike | number | string
  }

  export type PropertyFinancingUpdateManyMutationInput = {
    totalValue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    installments?: IntFieldUpdateOperationsInput | number
    interest?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type PropertyFinancingUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    totalValue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    installments?: IntFieldUpdateOperationsInput | number
    interest?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type TransactionCreateInput = {
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    period_data?: PeriodicTransactionCreateNestedOneWithoutTransactionInput
    simulations?: Transaction_SimulationCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateInput = {
    id?: number
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    period_data?: PeriodicTransactionUncheckedCreateNestedOneWithoutTransactionInput
    simulations?: Transaction_SimulationUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUpdateInput = {
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period_data?: PeriodicTransactionUpdateOneWithoutTransactionNestedInput
    simulations?: Transaction_SimulationUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period_data?: PeriodicTransactionUncheckedUpdateOneWithoutTransactionNestedInput
    simulations?: Transaction_SimulationUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionCreateManyInput = {
    id?: number
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
  }

  export type TransactionUpdateManyMutationInput = {
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PeriodicTransactionCreateInput = {
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    transaction: TransactionCreateNestedOneWithoutPeriod_dataInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutPeriodicTransactionInput
  }

  export type PeriodicTransactionUncheckedCreateInput = {
    id?: number
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    transactionId: number
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutPeriodicTransactionInput
  }

  export type PeriodicTransactionUpdateInput = {
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction?: TransactionUpdateOneRequiredWithoutPeriod_dataNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutPeriodicTransactionNestedInput
  }

  export type PeriodicTransactionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transactionId?: IntFieldUpdateOperationsInput | number
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutPeriodicTransactionNestedInput
  }

  export type PeriodicTransactionCreateManyInput = {
    id?: number
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    transactionId: number
  }

  export type PeriodicTransactionUpdateManyMutationInput = {
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PeriodicTransactionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transactionId?: IntFieldUpdateOperationsInput | number
  }

  export type InsuranceCreateInput = {
    name: string
    type: $Enums.InsuranceType
    premium: Decimal | DecimalJsLike | number | string
    insured_value: Decimal | DecimalJsLike | number | string
    start_date: Date | string
    end_date?: Date | string | null
    simulations?: Insurance_SimulationCreateNestedManyWithoutInsuranceInput
  }

  export type InsuranceUncheckedCreateInput = {
    id?: number
    name: string
    type: $Enums.InsuranceType
    premium: Decimal | DecimalJsLike | number | string
    insured_value: Decimal | DecimalJsLike | number | string
    start_date: Date | string
    end_date?: Date | string | null
    simulations?: Insurance_SimulationUncheckedCreateNestedManyWithoutInsuranceInput
  }

  export type InsuranceUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumInsuranceTypeFieldUpdateOperationsInput | $Enums.InsuranceType
    premium?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    simulations?: Insurance_SimulationUpdateManyWithoutInsuranceNestedInput
  }

  export type InsuranceUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumInsuranceTypeFieldUpdateOperationsInput | $Enums.InsuranceType
    premium?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    simulations?: Insurance_SimulationUncheckedUpdateManyWithoutInsuranceNestedInput
  }

  export type InsuranceCreateManyInput = {
    id?: number
    name: string
    type: $Enums.InsuranceType
    premium: Decimal | DecimalJsLike | number | string
    insured_value: Decimal | DecimalJsLike | number | string
    start_date: Date | string
    end_date?: Date | string | null
  }

  export type InsuranceUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumInsuranceTypeFieldUpdateOperationsInput | $Enums.InsuranceType
    premium?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type InsuranceUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumInsuranceTypeFieldUpdateOperationsInput | $Enums.InsuranceType
    premium?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type Insurance_SimulationCreateInput = {
    simulation: SimulationCreateNestedOneWithoutInsurancesInput
    insurance: InsuranceCreateNestedOneWithoutSimulationsInput
  }

  export type Insurance_SimulationUncheckedCreateInput = {
    simulationId: number
    insuranceId: number
  }

  export type Insurance_SimulationUpdateInput = {
    simulation?: SimulationUpdateOneRequiredWithoutInsurancesNestedInput
    insurance?: InsuranceUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type Insurance_SimulationUncheckedUpdateInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    insuranceId?: IntFieldUpdateOperationsInput | number
  }

  export type Insurance_SimulationCreateManyInput = {
    simulationId: number
    insuranceId: number
  }

  export type Insurance_SimulationUpdateManyMutationInput = {

  }

  export type Insurance_SimulationUncheckedUpdateManyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    insuranceId?: IntFieldUpdateOperationsInput | number
  }

  export type Transaction_SimulationCreateInput = {
    simulation: SimulationCreateNestedOneWithoutTransactionsInput
    transaction: TransactionCreateNestedOneWithoutSimulationsInput
  }

  export type Transaction_SimulationUncheckedCreateInput = {
    simulationId: number
    transactionId: number
  }

  export type Transaction_SimulationUpdateInput = {
    simulation?: SimulationUpdateOneRequiredWithoutTransactionsNestedInput
    transaction?: TransactionUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type Transaction_SimulationUncheckedUpdateInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    transactionId?: IntFieldUpdateOperationsInput | number
  }

  export type Transaction_SimulationCreateManyInput = {
    simulationId: number
    transactionId: number
  }

  export type Transaction_SimulationUpdateManyMutationInput = {

  }

  export type Transaction_SimulationUncheckedUpdateManyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    transactionId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAsset_SimulationCreateInput = {
    simulation: SimulationCreateNestedOneWithoutLiquidAssetsInput
    asset: LiquidAssetCreateNestedOneWithoutSimulationsInput
  }

  export type LiquidAsset_SimulationUncheckedCreateInput = {
    simulationId: number
    liquidAssetId: number
  }

  export type LiquidAsset_SimulationUpdateInput = {
    simulation?: SimulationUpdateOneRequiredWithoutLiquidAssetsNestedInput
    asset?: LiquidAssetUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type LiquidAsset_SimulationUncheckedUpdateInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    liquidAssetId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAsset_SimulationCreateManyInput = {
    simulationId: number
    liquidAssetId: number
  }

  export type LiquidAsset_SimulationUpdateManyMutationInput = {

  }

  export type LiquidAsset_SimulationUncheckedUpdateManyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    liquidAssetId?: IntFieldUpdateOperationsInput | number
  }

  export type Property_SimulationCreateInput = {
    simulation: SimulationCreateNestedOneWithoutPropertiesInput
    property: PropertyCreateNestedOneWithoutSimulationsInput
  }

  export type Property_SimulationUncheckedCreateInput = {
    simulationId: number
    propertyId: number
  }

  export type Property_SimulationUpdateInput = {
    simulation?: SimulationUpdateOneRequiredWithoutPropertiesNestedInput
    property?: PropertyUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type Property_SimulationUncheckedUpdateInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    propertyId?: IntFieldUpdateOperationsInput | number
  }

  export type Property_SimulationCreateManyInput = {
    simulationId: number
    propertyId: number
  }

  export type Property_SimulationUpdateManyMutationInput = {

  }

  export type Property_SimulationUncheckedUpdateManyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    propertyId?: IntFieldUpdateOperationsInput | number
  }

  export type PeriodicTransaction_SimulationCreateInput = {
    simulation: SimulationCreateNestedOneWithoutPeriodicTransaction_SimulationInput
    periodicTransaction: PeriodicTransactionCreateNestedOneWithoutPeriodicTransaction_SimulationInput
  }

  export type PeriodicTransaction_SimulationUncheckedCreateInput = {
    simulationId: number
    periodicTransactionId: number
  }

  export type PeriodicTransaction_SimulationUpdateInput = {
    simulation?: SimulationUpdateOneRequiredWithoutPeriodicTransaction_SimulationNestedInput
    periodicTransaction?: PeriodicTransactionUpdateOneRequiredWithoutPeriodicTransaction_SimulationNestedInput
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    periodicTransactionId?: IntFieldUpdateOperationsInput | number
  }

  export type PeriodicTransaction_SimulationCreateManyInput = {
    simulationId: number
    periodicTransactionId: number
  }

  export type PeriodicTransaction_SimulationUpdateManyMutationInput = {

  }

  export type PeriodicTransaction_SimulationUncheckedUpdateManyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
    periodicTransactionId?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SimulationListRelationFilter = {
    every?: SimulationWhereInput
    some?: SimulationWhereInput
    none?: SimulationWhereInput
  }

  export type SimulationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    birth_date?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    birth_date?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    birth_date?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumSimulationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SimulationType | EnumSimulationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSimulationTypeFilter<$PrismaModel> | $Enums.SimulationType
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type SimulationNullableScalarRelationFilter = {
    is?: SimulationWhereInput | null
    isNot?: SimulationWhereInput | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type LiquidAsset_SimulationListRelationFilter = {
    every?: LiquidAsset_SimulationWhereInput
    some?: LiquidAsset_SimulationWhereInput
    none?: LiquidAsset_SimulationWhereInput
  }

  export type Property_SimulationListRelationFilter = {
    every?: Property_SimulationWhereInput
    some?: Property_SimulationWhereInput
    none?: Property_SimulationWhereInput
  }

  export type Transaction_SimulationListRelationFilter = {
    every?: Transaction_SimulationWhereInput
    some?: Transaction_SimulationWhereInput
    none?: Transaction_SimulationWhereInput
  }

  export type Insurance_SimulationListRelationFilter = {
    every?: Insurance_SimulationWhereInput
    some?: Insurance_SimulationWhereInput
    none?: Insurance_SimulationWhereInput
  }

  export type PeriodicTransaction_SimulationListRelationFilter = {
    every?: PeriodicTransaction_SimulationWhereInput
    some?: PeriodicTransaction_SimulationWhereInput
    none?: PeriodicTransaction_SimulationWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type LiquidAsset_SimulationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type Property_SimulationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type Transaction_SimulationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type Insurance_SimulationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PeriodicTransaction_SimulationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SimulationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    type?: SortOrder
    parentId?: SortOrder
    userId?: SortOrder
  }

  export type SimulationAvgOrderByAggregateInput = {
    id?: SortOrder
    parentId?: SortOrder
    userId?: SortOrder
  }

  export type SimulationMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    type?: SortOrder
    parentId?: SortOrder
    userId?: SortOrder
  }

  export type SimulationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    type?: SortOrder
    parentId?: SortOrder
    userId?: SortOrder
  }

  export type SimulationSumOrderByAggregateInput = {
    id?: SortOrder
    parentId?: SortOrder
    userId?: SortOrder
  }

  export type EnumSimulationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SimulationType | EnumSimulationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSimulationTypeWithAggregatesFilter<$PrismaModel> | $Enums.SimulationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSimulationTypeFilter<$PrismaModel>
    _max?: NestedEnumSimulationTypeFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type LiquidAssetCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
  }

  export type LiquidAssetAvgOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
  }

  export type LiquidAssetMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
  }

  export type LiquidAssetMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
  }

  export type LiquidAssetSumOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type PropertyFinancingNullableScalarRelationFilter = {
    is?: PropertyFinancingWhereInput | null
    isNot?: PropertyFinancingWhereInput | null
  }

  export type PropertyCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    financingId?: SortOrder
  }

  export type PropertyAvgOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
    financingId?: SortOrder
  }

  export type PropertyMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    financingId?: SortOrder
  }

  export type PropertyMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    value?: SortOrder
    date?: SortOrder
    financingId?: SortOrder
  }

  export type PropertySumOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
    financingId?: SortOrder
  }

  export type PropertyNullableScalarRelationFilter = {
    is?: PropertyWhereInput | null
    isNot?: PropertyWhereInput | null
  }

  export type PropertyFinancingCountOrderByAggregateInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
  }

  export type PropertyFinancingAvgOrderByAggregateInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
  }

  export type PropertyFinancingMaxOrderByAggregateInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
  }

  export type PropertyFinancingMinOrderByAggregateInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
  }

  export type PropertyFinancingSumOrderByAggregateInput = {
    id?: SortOrder
    totalValue?: SortOrder
    installments?: SortOrder
    interest?: SortOrder
    downPayment?: SortOrder
  }

  export type EnumTransactionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionType | EnumTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionTypeFilter<$PrismaModel> | $Enums.TransactionType
  }

  export type PeriodicTransactionNullableScalarRelationFilter = {
    is?: PeriodicTransactionWhereInput | null
    isNot?: PeriodicTransactionWhereInput | null
  }

  export type TransactionCountOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    value?: SortOrder
    date?: SortOrder
  }

  export type TransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
  }

  export type TransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    value?: SortOrder
    date?: SortOrder
  }

  export type TransactionMinOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    value?: SortOrder
    date?: SortOrder
  }

  export type TransactionSumOrderByAggregateInput = {
    id?: SortOrder
    value?: SortOrder
  }

  export type EnumTransactionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionType | EnumTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionTypeWithAggregatesFilter<$PrismaModel> | $Enums.TransactionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransactionTypeFilter<$PrismaModel>
    _max?: NestedEnumTransactionTypeFilter<$PrismaModel>
  }

  export type EnumFrequencyFilter<$PrismaModel = never> = {
    equals?: $Enums.Frequency | EnumFrequencyFieldRefInput<$PrismaModel>
    in?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    not?: NestedEnumFrequencyFilter<$PrismaModel> | $Enums.Frequency
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type TransactionScalarRelationFilter = {
    is?: TransactionWhereInput
    isNot?: TransactionWhereInput
  }

  export type PeriodicTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    frequency?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    transactionId?: SortOrder
  }

  export type PeriodicTransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
  }

  export type PeriodicTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    frequency?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    transactionId?: SortOrder
  }

  export type PeriodicTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    frequency?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    transactionId?: SortOrder
  }

  export type PeriodicTransactionSumOrderByAggregateInput = {
    id?: SortOrder
    transactionId?: SortOrder
  }

  export type EnumFrequencyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Frequency | EnumFrequencyFieldRefInput<$PrismaModel>
    in?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    not?: NestedEnumFrequencyWithAggregatesFilter<$PrismaModel> | $Enums.Frequency
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFrequencyFilter<$PrismaModel>
    _max?: NestedEnumFrequencyFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumInsuranceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InsuranceType | EnumInsuranceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInsuranceTypeFilter<$PrismaModel> | $Enums.InsuranceType
  }

  export type InsuranceCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
  }

  export type InsuranceAvgOrderByAggregateInput = {
    id?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
  }

  export type InsuranceMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
  }

  export type InsuranceMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
  }

  export type InsuranceSumOrderByAggregateInput = {
    id?: SortOrder
    premium?: SortOrder
    insured_value?: SortOrder
  }

  export type EnumInsuranceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InsuranceType | EnumInsuranceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInsuranceTypeWithAggregatesFilter<$PrismaModel> | $Enums.InsuranceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInsuranceTypeFilter<$PrismaModel>
    _max?: NestedEnumInsuranceTypeFilter<$PrismaModel>
  }

  export type SimulationScalarRelationFilter = {
    is?: SimulationWhereInput
    isNot?: SimulationWhereInput
  }

  export type InsuranceScalarRelationFilter = {
    is?: InsuranceWhereInput
    isNot?: InsuranceWhereInput
  }

  export type Insurance_SimulationSimulationIdInsuranceIdCompoundUniqueInput = {
    simulationId: number
    insuranceId: number
  }

  export type Insurance_SimulationCountOrderByAggregateInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
  }

  export type Insurance_SimulationAvgOrderByAggregateInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
  }

  export type Insurance_SimulationMaxOrderByAggregateInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
  }

  export type Insurance_SimulationMinOrderByAggregateInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
  }

  export type Insurance_SimulationSumOrderByAggregateInput = {
    simulationId?: SortOrder
    insuranceId?: SortOrder
  }

  export type Transaction_SimulationSimulationIdTransactionIdCompoundUniqueInput = {
    simulationId: number
    transactionId: number
  }

  export type Transaction_SimulationCountOrderByAggregateInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
  }

  export type Transaction_SimulationAvgOrderByAggregateInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
  }

  export type Transaction_SimulationMaxOrderByAggregateInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
  }

  export type Transaction_SimulationMinOrderByAggregateInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
  }

  export type Transaction_SimulationSumOrderByAggregateInput = {
    simulationId?: SortOrder
    transactionId?: SortOrder
  }

  export type LiquidAssetScalarRelationFilter = {
    is?: LiquidAssetWhereInput
    isNot?: LiquidAssetWhereInput
  }

  export type LiquidAsset_SimulationSimulationIdLiquidAssetIdCompoundUniqueInput = {
    simulationId: number
    liquidAssetId: number
  }

  export type LiquidAsset_SimulationCountOrderByAggregateInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
  }

  export type LiquidAsset_SimulationAvgOrderByAggregateInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
  }

  export type LiquidAsset_SimulationMaxOrderByAggregateInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
  }

  export type LiquidAsset_SimulationMinOrderByAggregateInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
  }

  export type LiquidAsset_SimulationSumOrderByAggregateInput = {
    simulationId?: SortOrder
    liquidAssetId?: SortOrder
  }

  export type PropertyScalarRelationFilter = {
    is?: PropertyWhereInput
    isNot?: PropertyWhereInput
  }

  export type Property_SimulationSimulationIdPropertyIdCompoundUniqueInput = {
    simulationId: number
    propertyId: number
  }

  export type Property_SimulationCountOrderByAggregateInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
  }

  export type Property_SimulationAvgOrderByAggregateInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
  }

  export type Property_SimulationMaxOrderByAggregateInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
  }

  export type Property_SimulationMinOrderByAggregateInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
  }

  export type Property_SimulationSumOrderByAggregateInput = {
    simulationId?: SortOrder
    propertyId?: SortOrder
  }

  export type PeriodicTransactionScalarRelationFilter = {
    is?: PeriodicTransactionWhereInput
    isNot?: PeriodicTransactionWhereInput
  }

  export type PeriodicTransaction_SimulationSimulationIdPeriodicTransactionIdCompoundUniqueInput = {
    simulationId: number
    periodicTransactionId: number
  }

  export type PeriodicTransaction_SimulationCountOrderByAggregateInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
  }

  export type PeriodicTransaction_SimulationAvgOrderByAggregateInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
  }

  export type PeriodicTransaction_SimulationMaxOrderByAggregateInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
  }

  export type PeriodicTransaction_SimulationMinOrderByAggregateInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
  }

  export type PeriodicTransaction_SimulationSumOrderByAggregateInput = {
    simulationId?: SortOrder
    periodicTransactionId?: SortOrder
  }

  export type SimulationCreateNestedManyWithoutUserInput = {
    create?: XOR<SimulationCreateWithoutUserInput, SimulationUncheckedCreateWithoutUserInput> | SimulationCreateWithoutUserInput[] | SimulationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutUserInput | SimulationCreateOrConnectWithoutUserInput[]
    createMany?: SimulationCreateManyUserInputEnvelope
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
  }

  export type SimulationUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SimulationCreateWithoutUserInput, SimulationUncheckedCreateWithoutUserInput> | SimulationCreateWithoutUserInput[] | SimulationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutUserInput | SimulationCreateOrConnectWithoutUserInput[]
    createMany?: SimulationCreateManyUserInputEnvelope
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SimulationUpdateManyWithoutUserNestedInput = {
    create?: XOR<SimulationCreateWithoutUserInput, SimulationUncheckedCreateWithoutUserInput> | SimulationCreateWithoutUserInput[] | SimulationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutUserInput | SimulationCreateOrConnectWithoutUserInput[]
    upsert?: SimulationUpsertWithWhereUniqueWithoutUserInput | SimulationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SimulationCreateManyUserInputEnvelope
    set?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    disconnect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    delete?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    update?: SimulationUpdateWithWhereUniqueWithoutUserInput | SimulationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SimulationUpdateManyWithWhereWithoutUserInput | SimulationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SimulationScalarWhereInput | SimulationScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type SimulationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SimulationCreateWithoutUserInput, SimulationUncheckedCreateWithoutUserInput> | SimulationCreateWithoutUserInput[] | SimulationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutUserInput | SimulationCreateOrConnectWithoutUserInput[]
    upsert?: SimulationUpsertWithWhereUniqueWithoutUserInput | SimulationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SimulationCreateManyUserInputEnvelope
    set?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    disconnect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    delete?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    update?: SimulationUpdateWithWhereUniqueWithoutUserInput | SimulationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SimulationUpdateManyWithWhereWithoutUserInput | SimulationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SimulationScalarWhereInput | SimulationScalarWhereInput[]
  }

  export type SimulationCreateNestedOneWithoutChildrenInput = {
    create?: XOR<SimulationCreateWithoutChildrenInput, SimulationUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutChildrenInput
    connect?: SimulationWhereUniqueInput
  }

  export type SimulationCreateNestedManyWithoutParentInput = {
    create?: XOR<SimulationCreateWithoutParentInput, SimulationUncheckedCreateWithoutParentInput> | SimulationCreateWithoutParentInput[] | SimulationUncheckedCreateWithoutParentInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutParentInput | SimulationCreateOrConnectWithoutParentInput[]
    createMany?: SimulationCreateManyParentInputEnvelope
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutSimulationsInput = {
    create?: XOR<UserCreateWithoutSimulationsInput, UserUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSimulationsInput
    connect?: UserWhereUniqueInput
  }

  export type LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutSimulationInput, LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput> | LiquidAsset_SimulationCreateWithoutSimulationInput[] | LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput | LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: LiquidAsset_SimulationCreateManySimulationInputEnvelope
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
  }

  export type Property_SimulationCreateNestedManyWithoutSimulationInput = {
    create?: XOR<Property_SimulationCreateWithoutSimulationInput, Property_SimulationUncheckedCreateWithoutSimulationInput> | Property_SimulationCreateWithoutSimulationInput[] | Property_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutSimulationInput | Property_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: Property_SimulationCreateManySimulationInputEnvelope
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
  }

  export type Transaction_SimulationCreateNestedManyWithoutSimulationInput = {
    create?: XOR<Transaction_SimulationCreateWithoutSimulationInput, Transaction_SimulationUncheckedCreateWithoutSimulationInput> | Transaction_SimulationCreateWithoutSimulationInput[] | Transaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutSimulationInput | Transaction_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: Transaction_SimulationCreateManySimulationInputEnvelope
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
  }

  export type Insurance_SimulationCreateNestedManyWithoutSimulationInput = {
    create?: XOR<Insurance_SimulationCreateWithoutSimulationInput, Insurance_SimulationUncheckedCreateWithoutSimulationInput> | Insurance_SimulationCreateWithoutSimulationInput[] | Insurance_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutSimulationInput | Insurance_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: Insurance_SimulationCreateManySimulationInputEnvelope
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
  }

  export type PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput> | PeriodicTransaction_SimulationCreateWithoutSimulationInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput | PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: PeriodicTransaction_SimulationCreateManySimulationInputEnvelope
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
  }

  export type SimulationUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<SimulationCreateWithoutParentInput, SimulationUncheckedCreateWithoutParentInput> | SimulationCreateWithoutParentInput[] | SimulationUncheckedCreateWithoutParentInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutParentInput | SimulationCreateOrConnectWithoutParentInput[]
    createMany?: SimulationCreateManyParentInputEnvelope
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
  }

  export type LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutSimulationInput, LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput> | LiquidAsset_SimulationCreateWithoutSimulationInput[] | LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput | LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: LiquidAsset_SimulationCreateManySimulationInputEnvelope
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
  }

  export type Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput = {
    create?: XOR<Property_SimulationCreateWithoutSimulationInput, Property_SimulationUncheckedCreateWithoutSimulationInput> | Property_SimulationCreateWithoutSimulationInput[] | Property_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutSimulationInput | Property_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: Property_SimulationCreateManySimulationInputEnvelope
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
  }

  export type Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput = {
    create?: XOR<Transaction_SimulationCreateWithoutSimulationInput, Transaction_SimulationUncheckedCreateWithoutSimulationInput> | Transaction_SimulationCreateWithoutSimulationInput[] | Transaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutSimulationInput | Transaction_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: Transaction_SimulationCreateManySimulationInputEnvelope
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
  }

  export type Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput = {
    create?: XOR<Insurance_SimulationCreateWithoutSimulationInput, Insurance_SimulationUncheckedCreateWithoutSimulationInput> | Insurance_SimulationCreateWithoutSimulationInput[] | Insurance_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutSimulationInput | Insurance_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: Insurance_SimulationCreateManySimulationInputEnvelope
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
  }

  export type PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput> | PeriodicTransaction_SimulationCreateWithoutSimulationInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput | PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput[]
    createMany?: PeriodicTransaction_SimulationCreateManySimulationInputEnvelope
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
  }

  export type EnumSimulationTypeFieldUpdateOperationsInput = {
    set?: $Enums.SimulationType
  }

  export type SimulationUpdateOneWithoutChildrenNestedInput = {
    create?: XOR<SimulationCreateWithoutChildrenInput, SimulationUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutChildrenInput
    upsert?: SimulationUpsertWithoutChildrenInput
    disconnect?: SimulationWhereInput | boolean
    delete?: SimulationWhereInput | boolean
    connect?: SimulationWhereUniqueInput
    update?: XOR<XOR<SimulationUpdateToOneWithWhereWithoutChildrenInput, SimulationUpdateWithoutChildrenInput>, SimulationUncheckedUpdateWithoutChildrenInput>
  }

  export type SimulationUpdateManyWithoutParentNestedInput = {
    create?: XOR<SimulationCreateWithoutParentInput, SimulationUncheckedCreateWithoutParentInput> | SimulationCreateWithoutParentInput[] | SimulationUncheckedCreateWithoutParentInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutParentInput | SimulationCreateOrConnectWithoutParentInput[]
    upsert?: SimulationUpsertWithWhereUniqueWithoutParentInput | SimulationUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: SimulationCreateManyParentInputEnvelope
    set?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    disconnect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    delete?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    update?: SimulationUpdateWithWhereUniqueWithoutParentInput | SimulationUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: SimulationUpdateManyWithWhereWithoutParentInput | SimulationUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: SimulationScalarWhereInput | SimulationScalarWhereInput[]
  }

  export type UserUpdateOneRequiredWithoutSimulationsNestedInput = {
    create?: XOR<UserCreateWithoutSimulationsInput, UserUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSimulationsInput
    upsert?: UserUpsertWithoutSimulationsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSimulationsInput, UserUpdateWithoutSimulationsInput>, UserUncheckedUpdateWithoutSimulationsInput>
  }

  export type LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutSimulationInput, LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput> | LiquidAsset_SimulationCreateWithoutSimulationInput[] | LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput | LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: LiquidAsset_SimulationUpsertWithWhereUniqueWithoutSimulationInput | LiquidAsset_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: LiquidAsset_SimulationCreateManySimulationInputEnvelope
    set?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    disconnect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    delete?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    update?: LiquidAsset_SimulationUpdateWithWhereUniqueWithoutSimulationInput | LiquidAsset_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: LiquidAsset_SimulationUpdateManyWithWhereWithoutSimulationInput | LiquidAsset_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: LiquidAsset_SimulationScalarWhereInput | LiquidAsset_SimulationScalarWhereInput[]
  }

  export type Property_SimulationUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<Property_SimulationCreateWithoutSimulationInput, Property_SimulationUncheckedCreateWithoutSimulationInput> | Property_SimulationCreateWithoutSimulationInput[] | Property_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutSimulationInput | Property_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: Property_SimulationUpsertWithWhereUniqueWithoutSimulationInput | Property_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: Property_SimulationCreateManySimulationInputEnvelope
    set?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    disconnect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    delete?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    update?: Property_SimulationUpdateWithWhereUniqueWithoutSimulationInput | Property_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: Property_SimulationUpdateManyWithWhereWithoutSimulationInput | Property_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: Property_SimulationScalarWhereInput | Property_SimulationScalarWhereInput[]
  }

  export type Transaction_SimulationUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<Transaction_SimulationCreateWithoutSimulationInput, Transaction_SimulationUncheckedCreateWithoutSimulationInput> | Transaction_SimulationCreateWithoutSimulationInput[] | Transaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutSimulationInput | Transaction_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: Transaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput | Transaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: Transaction_SimulationCreateManySimulationInputEnvelope
    set?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    disconnect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    delete?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    update?: Transaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput | Transaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: Transaction_SimulationUpdateManyWithWhereWithoutSimulationInput | Transaction_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: Transaction_SimulationScalarWhereInput | Transaction_SimulationScalarWhereInput[]
  }

  export type Insurance_SimulationUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<Insurance_SimulationCreateWithoutSimulationInput, Insurance_SimulationUncheckedCreateWithoutSimulationInput> | Insurance_SimulationCreateWithoutSimulationInput[] | Insurance_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutSimulationInput | Insurance_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: Insurance_SimulationUpsertWithWhereUniqueWithoutSimulationInput | Insurance_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: Insurance_SimulationCreateManySimulationInputEnvelope
    set?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    disconnect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    delete?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    update?: Insurance_SimulationUpdateWithWhereUniqueWithoutSimulationInput | Insurance_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: Insurance_SimulationUpdateManyWithWhereWithoutSimulationInput | Insurance_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: Insurance_SimulationScalarWhereInput | Insurance_SimulationScalarWhereInput[]
  }

  export type PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput> | PeriodicTransaction_SimulationCreateWithoutSimulationInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput | PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput | PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: PeriodicTransaction_SimulationCreateManySimulationInputEnvelope
    set?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    disconnect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    delete?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    update?: PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput | PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: PeriodicTransaction_SimulationUpdateManyWithWhereWithoutSimulationInput | PeriodicTransaction_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: PeriodicTransaction_SimulationScalarWhereInput | PeriodicTransaction_SimulationScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type SimulationUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<SimulationCreateWithoutParentInput, SimulationUncheckedCreateWithoutParentInput> | SimulationCreateWithoutParentInput[] | SimulationUncheckedCreateWithoutParentInput[]
    connectOrCreate?: SimulationCreateOrConnectWithoutParentInput | SimulationCreateOrConnectWithoutParentInput[]
    upsert?: SimulationUpsertWithWhereUniqueWithoutParentInput | SimulationUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: SimulationCreateManyParentInputEnvelope
    set?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    disconnect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    delete?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    connect?: SimulationWhereUniqueInput | SimulationWhereUniqueInput[]
    update?: SimulationUpdateWithWhereUniqueWithoutParentInput | SimulationUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: SimulationUpdateManyWithWhereWithoutParentInput | SimulationUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: SimulationScalarWhereInput | SimulationScalarWhereInput[]
  }

  export type LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutSimulationInput, LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput> | LiquidAsset_SimulationCreateWithoutSimulationInput[] | LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput | LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: LiquidAsset_SimulationUpsertWithWhereUniqueWithoutSimulationInput | LiquidAsset_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: LiquidAsset_SimulationCreateManySimulationInputEnvelope
    set?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    disconnect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    delete?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    update?: LiquidAsset_SimulationUpdateWithWhereUniqueWithoutSimulationInput | LiquidAsset_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: LiquidAsset_SimulationUpdateManyWithWhereWithoutSimulationInput | LiquidAsset_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: LiquidAsset_SimulationScalarWhereInput | LiquidAsset_SimulationScalarWhereInput[]
  }

  export type Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<Property_SimulationCreateWithoutSimulationInput, Property_SimulationUncheckedCreateWithoutSimulationInput> | Property_SimulationCreateWithoutSimulationInput[] | Property_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutSimulationInput | Property_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: Property_SimulationUpsertWithWhereUniqueWithoutSimulationInput | Property_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: Property_SimulationCreateManySimulationInputEnvelope
    set?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    disconnect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    delete?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    update?: Property_SimulationUpdateWithWhereUniqueWithoutSimulationInput | Property_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: Property_SimulationUpdateManyWithWhereWithoutSimulationInput | Property_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: Property_SimulationScalarWhereInput | Property_SimulationScalarWhereInput[]
  }

  export type Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<Transaction_SimulationCreateWithoutSimulationInput, Transaction_SimulationUncheckedCreateWithoutSimulationInput> | Transaction_SimulationCreateWithoutSimulationInput[] | Transaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutSimulationInput | Transaction_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: Transaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput | Transaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: Transaction_SimulationCreateManySimulationInputEnvelope
    set?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    disconnect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    delete?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    update?: Transaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput | Transaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: Transaction_SimulationUpdateManyWithWhereWithoutSimulationInput | Transaction_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: Transaction_SimulationScalarWhereInput | Transaction_SimulationScalarWhereInput[]
  }

  export type Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<Insurance_SimulationCreateWithoutSimulationInput, Insurance_SimulationUncheckedCreateWithoutSimulationInput> | Insurance_SimulationCreateWithoutSimulationInput[] | Insurance_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutSimulationInput | Insurance_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: Insurance_SimulationUpsertWithWhereUniqueWithoutSimulationInput | Insurance_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: Insurance_SimulationCreateManySimulationInputEnvelope
    set?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    disconnect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    delete?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    update?: Insurance_SimulationUpdateWithWhereUniqueWithoutSimulationInput | Insurance_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: Insurance_SimulationUpdateManyWithWhereWithoutSimulationInput | Insurance_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: Insurance_SimulationScalarWhereInput | Insurance_SimulationScalarWhereInput[]
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput> | PeriodicTransaction_SimulationCreateWithoutSimulationInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput | PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput[]
    upsert?: PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput | PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput[]
    createMany?: PeriodicTransaction_SimulationCreateManySimulationInputEnvelope
    set?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    disconnect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    delete?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    update?: PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput | PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput[]
    updateMany?: PeriodicTransaction_SimulationUpdateManyWithWhereWithoutSimulationInput | PeriodicTransaction_SimulationUpdateManyWithWhereWithoutSimulationInput[]
    deleteMany?: PeriodicTransaction_SimulationScalarWhereInput | PeriodicTransaction_SimulationScalarWhereInput[]
  }

  export type LiquidAsset_SimulationCreateNestedManyWithoutAssetInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutAssetInput, LiquidAsset_SimulationUncheckedCreateWithoutAssetInput> | LiquidAsset_SimulationCreateWithoutAssetInput[] | LiquidAsset_SimulationUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutAssetInput | LiquidAsset_SimulationCreateOrConnectWithoutAssetInput[]
    createMany?: LiquidAsset_SimulationCreateManyAssetInputEnvelope
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
  }

  export type LiquidAsset_SimulationUncheckedCreateNestedManyWithoutAssetInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutAssetInput, LiquidAsset_SimulationUncheckedCreateWithoutAssetInput> | LiquidAsset_SimulationCreateWithoutAssetInput[] | LiquidAsset_SimulationUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutAssetInput | LiquidAsset_SimulationCreateOrConnectWithoutAssetInput[]
    createMany?: LiquidAsset_SimulationCreateManyAssetInputEnvelope
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type LiquidAsset_SimulationUpdateManyWithoutAssetNestedInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutAssetInput, LiquidAsset_SimulationUncheckedCreateWithoutAssetInput> | LiquidAsset_SimulationCreateWithoutAssetInput[] | LiquidAsset_SimulationUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutAssetInput | LiquidAsset_SimulationCreateOrConnectWithoutAssetInput[]
    upsert?: LiquidAsset_SimulationUpsertWithWhereUniqueWithoutAssetInput | LiquidAsset_SimulationUpsertWithWhereUniqueWithoutAssetInput[]
    createMany?: LiquidAsset_SimulationCreateManyAssetInputEnvelope
    set?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    disconnect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    delete?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    update?: LiquidAsset_SimulationUpdateWithWhereUniqueWithoutAssetInput | LiquidAsset_SimulationUpdateWithWhereUniqueWithoutAssetInput[]
    updateMany?: LiquidAsset_SimulationUpdateManyWithWhereWithoutAssetInput | LiquidAsset_SimulationUpdateManyWithWhereWithoutAssetInput[]
    deleteMany?: LiquidAsset_SimulationScalarWhereInput | LiquidAsset_SimulationScalarWhereInput[]
  }

  export type LiquidAsset_SimulationUncheckedUpdateManyWithoutAssetNestedInput = {
    create?: XOR<LiquidAsset_SimulationCreateWithoutAssetInput, LiquidAsset_SimulationUncheckedCreateWithoutAssetInput> | LiquidAsset_SimulationCreateWithoutAssetInput[] | LiquidAsset_SimulationUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: LiquidAsset_SimulationCreateOrConnectWithoutAssetInput | LiquidAsset_SimulationCreateOrConnectWithoutAssetInput[]
    upsert?: LiquidAsset_SimulationUpsertWithWhereUniqueWithoutAssetInput | LiquidAsset_SimulationUpsertWithWhereUniqueWithoutAssetInput[]
    createMany?: LiquidAsset_SimulationCreateManyAssetInputEnvelope
    set?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    disconnect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    delete?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    connect?: LiquidAsset_SimulationWhereUniqueInput | LiquidAsset_SimulationWhereUniqueInput[]
    update?: LiquidAsset_SimulationUpdateWithWhereUniqueWithoutAssetInput | LiquidAsset_SimulationUpdateWithWhereUniqueWithoutAssetInput[]
    updateMany?: LiquidAsset_SimulationUpdateManyWithWhereWithoutAssetInput | LiquidAsset_SimulationUpdateManyWithWhereWithoutAssetInput[]
    deleteMany?: LiquidAsset_SimulationScalarWhereInput | LiquidAsset_SimulationScalarWhereInput[]
  }

  export type PropertyFinancingCreateNestedOneWithoutPropertyInput = {
    create?: XOR<PropertyFinancingCreateWithoutPropertyInput, PropertyFinancingUncheckedCreateWithoutPropertyInput>
    connectOrCreate?: PropertyFinancingCreateOrConnectWithoutPropertyInput
    connect?: PropertyFinancingWhereUniqueInput
  }

  export type Property_SimulationCreateNestedManyWithoutPropertyInput = {
    create?: XOR<Property_SimulationCreateWithoutPropertyInput, Property_SimulationUncheckedCreateWithoutPropertyInput> | Property_SimulationCreateWithoutPropertyInput[] | Property_SimulationUncheckedCreateWithoutPropertyInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutPropertyInput | Property_SimulationCreateOrConnectWithoutPropertyInput[]
    createMany?: Property_SimulationCreateManyPropertyInputEnvelope
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
  }

  export type Property_SimulationUncheckedCreateNestedManyWithoutPropertyInput = {
    create?: XOR<Property_SimulationCreateWithoutPropertyInput, Property_SimulationUncheckedCreateWithoutPropertyInput> | Property_SimulationCreateWithoutPropertyInput[] | Property_SimulationUncheckedCreateWithoutPropertyInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutPropertyInput | Property_SimulationCreateOrConnectWithoutPropertyInput[]
    createMany?: Property_SimulationCreateManyPropertyInputEnvelope
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
  }

  export type PropertyFinancingUpdateOneWithoutPropertyNestedInput = {
    create?: XOR<PropertyFinancingCreateWithoutPropertyInput, PropertyFinancingUncheckedCreateWithoutPropertyInput>
    connectOrCreate?: PropertyFinancingCreateOrConnectWithoutPropertyInput
    upsert?: PropertyFinancingUpsertWithoutPropertyInput
    disconnect?: PropertyFinancingWhereInput | boolean
    delete?: PropertyFinancingWhereInput | boolean
    connect?: PropertyFinancingWhereUniqueInput
    update?: XOR<XOR<PropertyFinancingUpdateToOneWithWhereWithoutPropertyInput, PropertyFinancingUpdateWithoutPropertyInput>, PropertyFinancingUncheckedUpdateWithoutPropertyInput>
  }

  export type Property_SimulationUpdateManyWithoutPropertyNestedInput = {
    create?: XOR<Property_SimulationCreateWithoutPropertyInput, Property_SimulationUncheckedCreateWithoutPropertyInput> | Property_SimulationCreateWithoutPropertyInput[] | Property_SimulationUncheckedCreateWithoutPropertyInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutPropertyInput | Property_SimulationCreateOrConnectWithoutPropertyInput[]
    upsert?: Property_SimulationUpsertWithWhereUniqueWithoutPropertyInput | Property_SimulationUpsertWithWhereUniqueWithoutPropertyInput[]
    createMany?: Property_SimulationCreateManyPropertyInputEnvelope
    set?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    disconnect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    delete?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    update?: Property_SimulationUpdateWithWhereUniqueWithoutPropertyInput | Property_SimulationUpdateWithWhereUniqueWithoutPropertyInput[]
    updateMany?: Property_SimulationUpdateManyWithWhereWithoutPropertyInput | Property_SimulationUpdateManyWithWhereWithoutPropertyInput[]
    deleteMany?: Property_SimulationScalarWhereInput | Property_SimulationScalarWhereInput[]
  }

  export type Property_SimulationUncheckedUpdateManyWithoutPropertyNestedInput = {
    create?: XOR<Property_SimulationCreateWithoutPropertyInput, Property_SimulationUncheckedCreateWithoutPropertyInput> | Property_SimulationCreateWithoutPropertyInput[] | Property_SimulationUncheckedCreateWithoutPropertyInput[]
    connectOrCreate?: Property_SimulationCreateOrConnectWithoutPropertyInput | Property_SimulationCreateOrConnectWithoutPropertyInput[]
    upsert?: Property_SimulationUpsertWithWhereUniqueWithoutPropertyInput | Property_SimulationUpsertWithWhereUniqueWithoutPropertyInput[]
    createMany?: Property_SimulationCreateManyPropertyInputEnvelope
    set?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    disconnect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    delete?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    connect?: Property_SimulationWhereUniqueInput | Property_SimulationWhereUniqueInput[]
    update?: Property_SimulationUpdateWithWhereUniqueWithoutPropertyInput | Property_SimulationUpdateWithWhereUniqueWithoutPropertyInput[]
    updateMany?: Property_SimulationUpdateManyWithWhereWithoutPropertyInput | Property_SimulationUpdateManyWithWhereWithoutPropertyInput[]
    deleteMany?: Property_SimulationScalarWhereInput | Property_SimulationScalarWhereInput[]
  }

  export type PropertyCreateNestedOneWithoutFinancingInput = {
    create?: XOR<PropertyCreateWithoutFinancingInput, PropertyUncheckedCreateWithoutFinancingInput>
    connectOrCreate?: PropertyCreateOrConnectWithoutFinancingInput
    connect?: PropertyWhereUniqueInput
  }

  export type PropertyUncheckedCreateNestedOneWithoutFinancingInput = {
    create?: XOR<PropertyCreateWithoutFinancingInput, PropertyUncheckedCreateWithoutFinancingInput>
    connectOrCreate?: PropertyCreateOrConnectWithoutFinancingInput
    connect?: PropertyWhereUniqueInput
  }

  export type PropertyUpdateOneWithoutFinancingNestedInput = {
    create?: XOR<PropertyCreateWithoutFinancingInput, PropertyUncheckedCreateWithoutFinancingInput>
    connectOrCreate?: PropertyCreateOrConnectWithoutFinancingInput
    upsert?: PropertyUpsertWithoutFinancingInput
    disconnect?: PropertyWhereInput | boolean
    delete?: PropertyWhereInput | boolean
    connect?: PropertyWhereUniqueInput
    update?: XOR<XOR<PropertyUpdateToOneWithWhereWithoutFinancingInput, PropertyUpdateWithoutFinancingInput>, PropertyUncheckedUpdateWithoutFinancingInput>
  }

  export type PropertyUncheckedUpdateOneWithoutFinancingNestedInput = {
    create?: XOR<PropertyCreateWithoutFinancingInput, PropertyUncheckedCreateWithoutFinancingInput>
    connectOrCreate?: PropertyCreateOrConnectWithoutFinancingInput
    upsert?: PropertyUpsertWithoutFinancingInput
    disconnect?: PropertyWhereInput | boolean
    delete?: PropertyWhereInput | boolean
    connect?: PropertyWhereUniqueInput
    update?: XOR<XOR<PropertyUpdateToOneWithWhereWithoutFinancingInput, PropertyUpdateWithoutFinancingInput>, PropertyUncheckedUpdateWithoutFinancingInput>
  }

  export type PeriodicTransactionCreateNestedOneWithoutTransactionInput = {
    create?: XOR<PeriodicTransactionCreateWithoutTransactionInput, PeriodicTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: PeriodicTransactionCreateOrConnectWithoutTransactionInput
    connect?: PeriodicTransactionWhereUniqueInput
  }

  export type Transaction_SimulationCreateNestedManyWithoutTransactionInput = {
    create?: XOR<Transaction_SimulationCreateWithoutTransactionInput, Transaction_SimulationUncheckedCreateWithoutTransactionInput> | Transaction_SimulationCreateWithoutTransactionInput[] | Transaction_SimulationUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutTransactionInput | Transaction_SimulationCreateOrConnectWithoutTransactionInput[]
    createMany?: Transaction_SimulationCreateManyTransactionInputEnvelope
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
  }

  export type PeriodicTransactionUncheckedCreateNestedOneWithoutTransactionInput = {
    create?: XOR<PeriodicTransactionCreateWithoutTransactionInput, PeriodicTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: PeriodicTransactionCreateOrConnectWithoutTransactionInput
    connect?: PeriodicTransactionWhereUniqueInput
  }

  export type Transaction_SimulationUncheckedCreateNestedManyWithoutTransactionInput = {
    create?: XOR<Transaction_SimulationCreateWithoutTransactionInput, Transaction_SimulationUncheckedCreateWithoutTransactionInput> | Transaction_SimulationCreateWithoutTransactionInput[] | Transaction_SimulationUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutTransactionInput | Transaction_SimulationCreateOrConnectWithoutTransactionInput[]
    createMany?: Transaction_SimulationCreateManyTransactionInputEnvelope
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
  }

  export type EnumTransactionTypeFieldUpdateOperationsInput = {
    set?: $Enums.TransactionType
  }

  export type PeriodicTransactionUpdateOneWithoutTransactionNestedInput = {
    create?: XOR<PeriodicTransactionCreateWithoutTransactionInput, PeriodicTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: PeriodicTransactionCreateOrConnectWithoutTransactionInput
    upsert?: PeriodicTransactionUpsertWithoutTransactionInput
    disconnect?: PeriodicTransactionWhereInput | boolean
    delete?: PeriodicTransactionWhereInput | boolean
    connect?: PeriodicTransactionWhereUniqueInput
    update?: XOR<XOR<PeriodicTransactionUpdateToOneWithWhereWithoutTransactionInput, PeriodicTransactionUpdateWithoutTransactionInput>, PeriodicTransactionUncheckedUpdateWithoutTransactionInput>
  }

  export type Transaction_SimulationUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<Transaction_SimulationCreateWithoutTransactionInput, Transaction_SimulationUncheckedCreateWithoutTransactionInput> | Transaction_SimulationCreateWithoutTransactionInput[] | Transaction_SimulationUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutTransactionInput | Transaction_SimulationCreateOrConnectWithoutTransactionInput[]
    upsert?: Transaction_SimulationUpsertWithWhereUniqueWithoutTransactionInput | Transaction_SimulationUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: Transaction_SimulationCreateManyTransactionInputEnvelope
    set?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    disconnect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    delete?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    update?: Transaction_SimulationUpdateWithWhereUniqueWithoutTransactionInput | Transaction_SimulationUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: Transaction_SimulationUpdateManyWithWhereWithoutTransactionInput | Transaction_SimulationUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: Transaction_SimulationScalarWhereInput | Transaction_SimulationScalarWhereInput[]
  }

  export type PeriodicTransactionUncheckedUpdateOneWithoutTransactionNestedInput = {
    create?: XOR<PeriodicTransactionCreateWithoutTransactionInput, PeriodicTransactionUncheckedCreateWithoutTransactionInput>
    connectOrCreate?: PeriodicTransactionCreateOrConnectWithoutTransactionInput
    upsert?: PeriodicTransactionUpsertWithoutTransactionInput
    disconnect?: PeriodicTransactionWhereInput | boolean
    delete?: PeriodicTransactionWhereInput | boolean
    connect?: PeriodicTransactionWhereUniqueInput
    update?: XOR<XOR<PeriodicTransactionUpdateToOneWithWhereWithoutTransactionInput, PeriodicTransactionUpdateWithoutTransactionInput>, PeriodicTransactionUncheckedUpdateWithoutTransactionInput>
  }

  export type Transaction_SimulationUncheckedUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<Transaction_SimulationCreateWithoutTransactionInput, Transaction_SimulationUncheckedCreateWithoutTransactionInput> | Transaction_SimulationCreateWithoutTransactionInput[] | Transaction_SimulationUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: Transaction_SimulationCreateOrConnectWithoutTransactionInput | Transaction_SimulationCreateOrConnectWithoutTransactionInput[]
    upsert?: Transaction_SimulationUpsertWithWhereUniqueWithoutTransactionInput | Transaction_SimulationUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: Transaction_SimulationCreateManyTransactionInputEnvelope
    set?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    disconnect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    delete?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    connect?: Transaction_SimulationWhereUniqueInput | Transaction_SimulationWhereUniqueInput[]
    update?: Transaction_SimulationUpdateWithWhereUniqueWithoutTransactionInput | Transaction_SimulationUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: Transaction_SimulationUpdateManyWithWhereWithoutTransactionInput | Transaction_SimulationUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: Transaction_SimulationScalarWhereInput | Transaction_SimulationScalarWhereInput[]
  }

  export type TransactionCreateNestedOneWithoutPeriod_dataInput = {
    create?: XOR<TransactionCreateWithoutPeriod_dataInput, TransactionUncheckedCreateWithoutPeriod_dataInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutPeriod_dataInput
    connect?: TransactionWhereUniqueInput
  }

  export type PeriodicTransaction_SimulationCreateNestedManyWithoutPeriodicTransactionInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput> | PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput[]
    createMany?: PeriodicTransaction_SimulationCreateManyPeriodicTransactionInputEnvelope
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
  }

  export type PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutPeriodicTransactionInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput> | PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput[]
    createMany?: PeriodicTransaction_SimulationCreateManyPeriodicTransactionInputEnvelope
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
  }

  export type EnumFrequencyFieldUpdateOperationsInput = {
    set?: $Enums.Frequency
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TransactionUpdateOneRequiredWithoutPeriod_dataNestedInput = {
    create?: XOR<TransactionCreateWithoutPeriod_dataInput, TransactionUncheckedCreateWithoutPeriod_dataInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutPeriod_dataInput
    upsert?: TransactionUpsertWithoutPeriod_dataInput
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutPeriod_dataInput, TransactionUpdateWithoutPeriod_dataInput>, TransactionUncheckedUpdateWithoutPeriod_dataInput>
  }

  export type PeriodicTransaction_SimulationUpdateManyWithoutPeriodicTransactionNestedInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput> | PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput[]
    upsert?: PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutPeriodicTransactionInput[]
    createMany?: PeriodicTransaction_SimulationCreateManyPeriodicTransactionInputEnvelope
    set?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    disconnect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    delete?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    update?: PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutPeriodicTransactionInput[]
    updateMany?: PeriodicTransaction_SimulationUpdateManyWithWhereWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationUpdateManyWithWhereWithoutPeriodicTransactionInput[]
    deleteMany?: PeriodicTransaction_SimulationScalarWhereInput | PeriodicTransaction_SimulationScalarWhereInput[]
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateManyWithoutPeriodicTransactionNestedInput = {
    create?: XOR<PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput> | PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput[] | PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput[]
    connectOrCreate?: PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput[]
    upsert?: PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutPeriodicTransactionInput[]
    createMany?: PeriodicTransaction_SimulationCreateManyPeriodicTransactionInputEnvelope
    set?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    disconnect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    delete?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    connect?: PeriodicTransaction_SimulationWhereUniqueInput | PeriodicTransaction_SimulationWhereUniqueInput[]
    update?: PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutPeriodicTransactionInput[]
    updateMany?: PeriodicTransaction_SimulationUpdateManyWithWhereWithoutPeriodicTransactionInput | PeriodicTransaction_SimulationUpdateManyWithWhereWithoutPeriodicTransactionInput[]
    deleteMany?: PeriodicTransaction_SimulationScalarWhereInput | PeriodicTransaction_SimulationScalarWhereInput[]
  }

  export type Insurance_SimulationCreateNestedManyWithoutInsuranceInput = {
    create?: XOR<Insurance_SimulationCreateWithoutInsuranceInput, Insurance_SimulationUncheckedCreateWithoutInsuranceInput> | Insurance_SimulationCreateWithoutInsuranceInput[] | Insurance_SimulationUncheckedCreateWithoutInsuranceInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutInsuranceInput | Insurance_SimulationCreateOrConnectWithoutInsuranceInput[]
    createMany?: Insurance_SimulationCreateManyInsuranceInputEnvelope
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
  }

  export type Insurance_SimulationUncheckedCreateNestedManyWithoutInsuranceInput = {
    create?: XOR<Insurance_SimulationCreateWithoutInsuranceInput, Insurance_SimulationUncheckedCreateWithoutInsuranceInput> | Insurance_SimulationCreateWithoutInsuranceInput[] | Insurance_SimulationUncheckedCreateWithoutInsuranceInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutInsuranceInput | Insurance_SimulationCreateOrConnectWithoutInsuranceInput[]
    createMany?: Insurance_SimulationCreateManyInsuranceInputEnvelope
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
  }

  export type EnumInsuranceTypeFieldUpdateOperationsInput = {
    set?: $Enums.InsuranceType
  }

  export type Insurance_SimulationUpdateManyWithoutInsuranceNestedInput = {
    create?: XOR<Insurance_SimulationCreateWithoutInsuranceInput, Insurance_SimulationUncheckedCreateWithoutInsuranceInput> | Insurance_SimulationCreateWithoutInsuranceInput[] | Insurance_SimulationUncheckedCreateWithoutInsuranceInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutInsuranceInput | Insurance_SimulationCreateOrConnectWithoutInsuranceInput[]
    upsert?: Insurance_SimulationUpsertWithWhereUniqueWithoutInsuranceInput | Insurance_SimulationUpsertWithWhereUniqueWithoutInsuranceInput[]
    createMany?: Insurance_SimulationCreateManyInsuranceInputEnvelope
    set?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    disconnect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    delete?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    update?: Insurance_SimulationUpdateWithWhereUniqueWithoutInsuranceInput | Insurance_SimulationUpdateWithWhereUniqueWithoutInsuranceInput[]
    updateMany?: Insurance_SimulationUpdateManyWithWhereWithoutInsuranceInput | Insurance_SimulationUpdateManyWithWhereWithoutInsuranceInput[]
    deleteMany?: Insurance_SimulationScalarWhereInput | Insurance_SimulationScalarWhereInput[]
  }

  export type Insurance_SimulationUncheckedUpdateManyWithoutInsuranceNestedInput = {
    create?: XOR<Insurance_SimulationCreateWithoutInsuranceInput, Insurance_SimulationUncheckedCreateWithoutInsuranceInput> | Insurance_SimulationCreateWithoutInsuranceInput[] | Insurance_SimulationUncheckedCreateWithoutInsuranceInput[]
    connectOrCreate?: Insurance_SimulationCreateOrConnectWithoutInsuranceInput | Insurance_SimulationCreateOrConnectWithoutInsuranceInput[]
    upsert?: Insurance_SimulationUpsertWithWhereUniqueWithoutInsuranceInput | Insurance_SimulationUpsertWithWhereUniqueWithoutInsuranceInput[]
    createMany?: Insurance_SimulationCreateManyInsuranceInputEnvelope
    set?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    disconnect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    delete?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    connect?: Insurance_SimulationWhereUniqueInput | Insurance_SimulationWhereUniqueInput[]
    update?: Insurance_SimulationUpdateWithWhereUniqueWithoutInsuranceInput | Insurance_SimulationUpdateWithWhereUniqueWithoutInsuranceInput[]
    updateMany?: Insurance_SimulationUpdateManyWithWhereWithoutInsuranceInput | Insurance_SimulationUpdateManyWithWhereWithoutInsuranceInput[]
    deleteMany?: Insurance_SimulationScalarWhereInput | Insurance_SimulationScalarWhereInput[]
  }

  export type SimulationCreateNestedOneWithoutInsurancesInput = {
    create?: XOR<SimulationCreateWithoutInsurancesInput, SimulationUncheckedCreateWithoutInsurancesInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutInsurancesInput
    connect?: SimulationWhereUniqueInput
  }

  export type InsuranceCreateNestedOneWithoutSimulationsInput = {
    create?: XOR<InsuranceCreateWithoutSimulationsInput, InsuranceUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: InsuranceCreateOrConnectWithoutSimulationsInput
    connect?: InsuranceWhereUniqueInput
  }

  export type SimulationUpdateOneRequiredWithoutInsurancesNestedInput = {
    create?: XOR<SimulationCreateWithoutInsurancesInput, SimulationUncheckedCreateWithoutInsurancesInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutInsurancesInput
    upsert?: SimulationUpsertWithoutInsurancesInput
    connect?: SimulationWhereUniqueInput
    update?: XOR<XOR<SimulationUpdateToOneWithWhereWithoutInsurancesInput, SimulationUpdateWithoutInsurancesInput>, SimulationUncheckedUpdateWithoutInsurancesInput>
  }

  export type InsuranceUpdateOneRequiredWithoutSimulationsNestedInput = {
    create?: XOR<InsuranceCreateWithoutSimulationsInput, InsuranceUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: InsuranceCreateOrConnectWithoutSimulationsInput
    upsert?: InsuranceUpsertWithoutSimulationsInput
    connect?: InsuranceWhereUniqueInput
    update?: XOR<XOR<InsuranceUpdateToOneWithWhereWithoutSimulationsInput, InsuranceUpdateWithoutSimulationsInput>, InsuranceUncheckedUpdateWithoutSimulationsInput>
  }

  export type SimulationCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<SimulationCreateWithoutTransactionsInput, SimulationUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutTransactionsInput
    connect?: SimulationWhereUniqueInput
  }

  export type TransactionCreateNestedOneWithoutSimulationsInput = {
    create?: XOR<TransactionCreateWithoutSimulationsInput, TransactionUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutSimulationsInput
    connect?: TransactionWhereUniqueInput
  }

  export type SimulationUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<SimulationCreateWithoutTransactionsInput, SimulationUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutTransactionsInput
    upsert?: SimulationUpsertWithoutTransactionsInput
    connect?: SimulationWhereUniqueInput
    update?: XOR<XOR<SimulationUpdateToOneWithWhereWithoutTransactionsInput, SimulationUpdateWithoutTransactionsInput>, SimulationUncheckedUpdateWithoutTransactionsInput>
  }

  export type TransactionUpdateOneRequiredWithoutSimulationsNestedInput = {
    create?: XOR<TransactionCreateWithoutSimulationsInput, TransactionUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutSimulationsInput
    upsert?: TransactionUpsertWithoutSimulationsInput
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutSimulationsInput, TransactionUpdateWithoutSimulationsInput>, TransactionUncheckedUpdateWithoutSimulationsInput>
  }

  export type SimulationCreateNestedOneWithoutLiquidAssetsInput = {
    create?: XOR<SimulationCreateWithoutLiquidAssetsInput, SimulationUncheckedCreateWithoutLiquidAssetsInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutLiquidAssetsInput
    connect?: SimulationWhereUniqueInput
  }

  export type LiquidAssetCreateNestedOneWithoutSimulationsInput = {
    create?: XOR<LiquidAssetCreateWithoutSimulationsInput, LiquidAssetUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: LiquidAssetCreateOrConnectWithoutSimulationsInput
    connect?: LiquidAssetWhereUniqueInput
  }

  export type SimulationUpdateOneRequiredWithoutLiquidAssetsNestedInput = {
    create?: XOR<SimulationCreateWithoutLiquidAssetsInput, SimulationUncheckedCreateWithoutLiquidAssetsInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutLiquidAssetsInput
    upsert?: SimulationUpsertWithoutLiquidAssetsInput
    connect?: SimulationWhereUniqueInput
    update?: XOR<XOR<SimulationUpdateToOneWithWhereWithoutLiquidAssetsInput, SimulationUpdateWithoutLiquidAssetsInput>, SimulationUncheckedUpdateWithoutLiquidAssetsInput>
  }

  export type LiquidAssetUpdateOneRequiredWithoutSimulationsNestedInput = {
    create?: XOR<LiquidAssetCreateWithoutSimulationsInput, LiquidAssetUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: LiquidAssetCreateOrConnectWithoutSimulationsInput
    upsert?: LiquidAssetUpsertWithoutSimulationsInput
    connect?: LiquidAssetWhereUniqueInput
    update?: XOR<XOR<LiquidAssetUpdateToOneWithWhereWithoutSimulationsInput, LiquidAssetUpdateWithoutSimulationsInput>, LiquidAssetUncheckedUpdateWithoutSimulationsInput>
  }

  export type SimulationCreateNestedOneWithoutPropertiesInput = {
    create?: XOR<SimulationCreateWithoutPropertiesInput, SimulationUncheckedCreateWithoutPropertiesInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutPropertiesInput
    connect?: SimulationWhereUniqueInput
  }

  export type PropertyCreateNestedOneWithoutSimulationsInput = {
    create?: XOR<PropertyCreateWithoutSimulationsInput, PropertyUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: PropertyCreateOrConnectWithoutSimulationsInput
    connect?: PropertyWhereUniqueInput
  }

  export type SimulationUpdateOneRequiredWithoutPropertiesNestedInput = {
    create?: XOR<SimulationCreateWithoutPropertiesInput, SimulationUncheckedCreateWithoutPropertiesInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutPropertiesInput
    upsert?: SimulationUpsertWithoutPropertiesInput
    connect?: SimulationWhereUniqueInput
    update?: XOR<XOR<SimulationUpdateToOneWithWhereWithoutPropertiesInput, SimulationUpdateWithoutPropertiesInput>, SimulationUncheckedUpdateWithoutPropertiesInput>
  }

  export type PropertyUpdateOneRequiredWithoutSimulationsNestedInput = {
    create?: XOR<PropertyCreateWithoutSimulationsInput, PropertyUncheckedCreateWithoutSimulationsInput>
    connectOrCreate?: PropertyCreateOrConnectWithoutSimulationsInput
    upsert?: PropertyUpsertWithoutSimulationsInput
    connect?: PropertyWhereUniqueInput
    update?: XOR<XOR<PropertyUpdateToOneWithWhereWithoutSimulationsInput, PropertyUpdateWithoutSimulationsInput>, PropertyUncheckedUpdateWithoutSimulationsInput>
  }

  export type SimulationCreateNestedOneWithoutPeriodicTransaction_SimulationInput = {
    create?: XOR<SimulationCreateWithoutPeriodicTransaction_SimulationInput, SimulationUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutPeriodicTransaction_SimulationInput
    connect?: SimulationWhereUniqueInput
  }

  export type PeriodicTransactionCreateNestedOneWithoutPeriodicTransaction_SimulationInput = {
    create?: XOR<PeriodicTransactionCreateWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
    connectOrCreate?: PeriodicTransactionCreateOrConnectWithoutPeriodicTransaction_SimulationInput
    connect?: PeriodicTransactionWhereUniqueInput
  }

  export type SimulationUpdateOneRequiredWithoutPeriodicTransaction_SimulationNestedInput = {
    create?: XOR<SimulationCreateWithoutPeriodicTransaction_SimulationInput, SimulationUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
    connectOrCreate?: SimulationCreateOrConnectWithoutPeriodicTransaction_SimulationInput
    upsert?: SimulationUpsertWithoutPeriodicTransaction_SimulationInput
    connect?: SimulationWhereUniqueInput
    update?: XOR<XOR<SimulationUpdateToOneWithWhereWithoutPeriodicTransaction_SimulationInput, SimulationUpdateWithoutPeriodicTransaction_SimulationInput>, SimulationUncheckedUpdateWithoutPeriodicTransaction_SimulationInput>
  }

  export type PeriodicTransactionUpdateOneRequiredWithoutPeriodicTransaction_SimulationNestedInput = {
    create?: XOR<PeriodicTransactionCreateWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
    connectOrCreate?: PeriodicTransactionCreateOrConnectWithoutPeriodicTransaction_SimulationInput
    upsert?: PeriodicTransactionUpsertWithoutPeriodicTransaction_SimulationInput
    connect?: PeriodicTransactionWhereUniqueInput
    update?: XOR<XOR<PeriodicTransactionUpdateToOneWithWhereWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUpdateWithoutPeriodicTransaction_SimulationInput>, PeriodicTransactionUncheckedUpdateWithoutPeriodicTransaction_SimulationInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumSimulationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SimulationType | EnumSimulationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSimulationTypeFilter<$PrismaModel> | $Enums.SimulationType
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumSimulationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SimulationType | EnumSimulationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SimulationType[] | ListEnumSimulationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSimulationTypeWithAggregatesFilter<$PrismaModel> | $Enums.SimulationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSimulationTypeFilter<$PrismaModel>
    _max?: NestedEnumSimulationTypeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumTransactionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionType | EnumTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionTypeFilter<$PrismaModel> | $Enums.TransactionType
  }

  export type NestedEnumTransactionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TransactionType | EnumTransactionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.TransactionType[] | ListEnumTransactionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumTransactionTypeWithAggregatesFilter<$PrismaModel> | $Enums.TransactionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTransactionTypeFilter<$PrismaModel>
    _max?: NestedEnumTransactionTypeFilter<$PrismaModel>
  }

  export type NestedEnumFrequencyFilter<$PrismaModel = never> = {
    equals?: $Enums.Frequency | EnumFrequencyFieldRefInput<$PrismaModel>
    in?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    not?: NestedEnumFrequencyFilter<$PrismaModel> | $Enums.Frequency
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumFrequencyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Frequency | EnumFrequencyFieldRefInput<$PrismaModel>
    in?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Frequency[] | ListEnumFrequencyFieldRefInput<$PrismaModel>
    not?: NestedEnumFrequencyWithAggregatesFilter<$PrismaModel> | $Enums.Frequency
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFrequencyFilter<$PrismaModel>
    _max?: NestedEnumFrequencyFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumInsuranceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InsuranceType | EnumInsuranceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInsuranceTypeFilter<$PrismaModel> | $Enums.InsuranceType
  }

  export type NestedEnumInsuranceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InsuranceType | EnumInsuranceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InsuranceType[] | ListEnumInsuranceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInsuranceTypeWithAggregatesFilter<$PrismaModel> | $Enums.InsuranceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInsuranceTypeFilter<$PrismaModel>
    _max?: NestedEnumInsuranceTypeFilter<$PrismaModel>
  }

  export type SimulationCreateWithoutUserInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutUserInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutUserInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutUserInput, SimulationUncheckedCreateWithoutUserInput>
  }

  export type SimulationCreateManyUserInputEnvelope = {
    data: SimulationCreateManyUserInput | SimulationCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SimulationUpsertWithWhereUniqueWithoutUserInput = {
    where: SimulationWhereUniqueInput
    update: XOR<SimulationUpdateWithoutUserInput, SimulationUncheckedUpdateWithoutUserInput>
    create: XOR<SimulationCreateWithoutUserInput, SimulationUncheckedCreateWithoutUserInput>
  }

  export type SimulationUpdateWithWhereUniqueWithoutUserInput = {
    where: SimulationWhereUniqueInput
    data: XOR<SimulationUpdateWithoutUserInput, SimulationUncheckedUpdateWithoutUserInput>
  }

  export type SimulationUpdateManyWithWhereWithoutUserInput = {
    where: SimulationScalarWhereInput
    data: XOR<SimulationUpdateManyMutationInput, SimulationUncheckedUpdateManyWithoutUserInput>
  }

  export type SimulationScalarWhereInput = {
    AND?: SimulationScalarWhereInput | SimulationScalarWhereInput[]
    OR?: SimulationScalarWhereInput[]
    NOT?: SimulationScalarWhereInput | SimulationScalarWhereInput[]
    id?: IntFilter<"Simulation"> | number
    name?: StringFilter<"Simulation"> | string
    start_date?: DateTimeFilter<"Simulation"> | Date | string
    type?: EnumSimulationTypeFilter<"Simulation"> | $Enums.SimulationType
    parentId?: IntNullableFilter<"Simulation"> | number | null
    userId?: IntFilter<"Simulation"> | number
  }

  export type SimulationCreateWithoutChildrenInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutChildrenInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutChildrenInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutChildrenInput, SimulationUncheckedCreateWithoutChildrenInput>
  }

  export type SimulationCreateWithoutParentInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutParentInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutParentInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutParentInput, SimulationUncheckedCreateWithoutParentInput>
  }

  export type SimulationCreateManyParentInputEnvelope = {
    data: SimulationCreateManyParentInput | SimulationCreateManyParentInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutSimulationsInput = {
    name: string
    birth_date: Date | string
  }

  export type UserUncheckedCreateWithoutSimulationsInput = {
    id?: number
    name: string
    birth_date: Date | string
  }

  export type UserCreateOrConnectWithoutSimulationsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSimulationsInput, UserUncheckedCreateWithoutSimulationsInput>
  }

  export type LiquidAsset_SimulationCreateWithoutSimulationInput = {
    asset: LiquidAssetCreateNestedOneWithoutSimulationsInput
  }

  export type LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput = {
    liquidAssetId: number
  }

  export type LiquidAsset_SimulationCreateOrConnectWithoutSimulationInput = {
    where: LiquidAsset_SimulationWhereUniqueInput
    create: XOR<LiquidAsset_SimulationCreateWithoutSimulationInput, LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type LiquidAsset_SimulationCreateManySimulationInputEnvelope = {
    data: LiquidAsset_SimulationCreateManySimulationInput | LiquidAsset_SimulationCreateManySimulationInput[]
    skipDuplicates?: boolean
  }

  export type Property_SimulationCreateWithoutSimulationInput = {
    property: PropertyCreateNestedOneWithoutSimulationsInput
  }

  export type Property_SimulationUncheckedCreateWithoutSimulationInput = {
    propertyId: number
  }

  export type Property_SimulationCreateOrConnectWithoutSimulationInput = {
    where: Property_SimulationWhereUniqueInput
    create: XOR<Property_SimulationCreateWithoutSimulationInput, Property_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type Property_SimulationCreateManySimulationInputEnvelope = {
    data: Property_SimulationCreateManySimulationInput | Property_SimulationCreateManySimulationInput[]
    skipDuplicates?: boolean
  }

  export type Transaction_SimulationCreateWithoutSimulationInput = {
    transaction: TransactionCreateNestedOneWithoutSimulationsInput
  }

  export type Transaction_SimulationUncheckedCreateWithoutSimulationInput = {
    transactionId: number
  }

  export type Transaction_SimulationCreateOrConnectWithoutSimulationInput = {
    where: Transaction_SimulationWhereUniqueInput
    create: XOR<Transaction_SimulationCreateWithoutSimulationInput, Transaction_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type Transaction_SimulationCreateManySimulationInputEnvelope = {
    data: Transaction_SimulationCreateManySimulationInput | Transaction_SimulationCreateManySimulationInput[]
    skipDuplicates?: boolean
  }

  export type Insurance_SimulationCreateWithoutSimulationInput = {
    insurance: InsuranceCreateNestedOneWithoutSimulationsInput
  }

  export type Insurance_SimulationUncheckedCreateWithoutSimulationInput = {
    insuranceId: number
  }

  export type Insurance_SimulationCreateOrConnectWithoutSimulationInput = {
    where: Insurance_SimulationWhereUniqueInput
    create: XOR<Insurance_SimulationCreateWithoutSimulationInput, Insurance_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type Insurance_SimulationCreateManySimulationInputEnvelope = {
    data: Insurance_SimulationCreateManySimulationInput | Insurance_SimulationCreateManySimulationInput[]
    skipDuplicates?: boolean
  }

  export type PeriodicTransaction_SimulationCreateWithoutSimulationInput = {
    periodicTransaction: PeriodicTransactionCreateNestedOneWithoutPeriodicTransaction_SimulationInput
  }

  export type PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput = {
    periodicTransactionId: number
  }

  export type PeriodicTransaction_SimulationCreateOrConnectWithoutSimulationInput = {
    where: PeriodicTransaction_SimulationWhereUniqueInput
    create: XOR<PeriodicTransaction_SimulationCreateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type PeriodicTransaction_SimulationCreateManySimulationInputEnvelope = {
    data: PeriodicTransaction_SimulationCreateManySimulationInput | PeriodicTransaction_SimulationCreateManySimulationInput[]
    skipDuplicates?: boolean
  }

  export type SimulationUpsertWithoutChildrenInput = {
    update: XOR<SimulationUpdateWithoutChildrenInput, SimulationUncheckedUpdateWithoutChildrenInput>
    create: XOR<SimulationCreateWithoutChildrenInput, SimulationUncheckedCreateWithoutChildrenInput>
    where?: SimulationWhereInput
  }

  export type SimulationUpdateToOneWithWhereWithoutChildrenInput = {
    where?: SimulationWhereInput
    data: XOR<SimulationUpdateWithoutChildrenInput, SimulationUncheckedUpdateWithoutChildrenInput>
  }

  export type SimulationUpdateWithoutChildrenInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutChildrenInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUpsertWithWhereUniqueWithoutParentInput = {
    where: SimulationWhereUniqueInput
    update: XOR<SimulationUpdateWithoutParentInput, SimulationUncheckedUpdateWithoutParentInput>
    create: XOR<SimulationCreateWithoutParentInput, SimulationUncheckedCreateWithoutParentInput>
  }

  export type SimulationUpdateWithWhereUniqueWithoutParentInput = {
    where: SimulationWhereUniqueInput
    data: XOR<SimulationUpdateWithoutParentInput, SimulationUncheckedUpdateWithoutParentInput>
  }

  export type SimulationUpdateManyWithWhereWithoutParentInput = {
    where: SimulationScalarWhereInput
    data: XOR<SimulationUpdateManyMutationInput, SimulationUncheckedUpdateManyWithoutParentInput>
  }

  export type UserUpsertWithoutSimulationsInput = {
    update: XOR<UserUpdateWithoutSimulationsInput, UserUncheckedUpdateWithoutSimulationsInput>
    create: XOR<UserCreateWithoutSimulationsInput, UserUncheckedCreateWithoutSimulationsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSimulationsInput, UserUncheckedUpdateWithoutSimulationsInput>
  }

  export type UserUpdateWithoutSimulationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    birth_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutSimulationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    birth_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LiquidAsset_SimulationUpsertWithWhereUniqueWithoutSimulationInput = {
    where: LiquidAsset_SimulationWhereUniqueInput
    update: XOR<LiquidAsset_SimulationUpdateWithoutSimulationInput, LiquidAsset_SimulationUncheckedUpdateWithoutSimulationInput>
    create: XOR<LiquidAsset_SimulationCreateWithoutSimulationInput, LiquidAsset_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type LiquidAsset_SimulationUpdateWithWhereUniqueWithoutSimulationInput = {
    where: LiquidAsset_SimulationWhereUniqueInput
    data: XOR<LiquidAsset_SimulationUpdateWithoutSimulationInput, LiquidAsset_SimulationUncheckedUpdateWithoutSimulationInput>
  }

  export type LiquidAsset_SimulationUpdateManyWithWhereWithoutSimulationInput = {
    where: LiquidAsset_SimulationScalarWhereInput
    data: XOR<LiquidAsset_SimulationUpdateManyMutationInput, LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationInput>
  }

  export type LiquidAsset_SimulationScalarWhereInput = {
    AND?: LiquidAsset_SimulationScalarWhereInput | LiquidAsset_SimulationScalarWhereInput[]
    OR?: LiquidAsset_SimulationScalarWhereInput[]
    NOT?: LiquidAsset_SimulationScalarWhereInput | LiquidAsset_SimulationScalarWhereInput[]
    simulationId?: IntFilter<"LiquidAsset_Simulation"> | number
    liquidAssetId?: IntFilter<"LiquidAsset_Simulation"> | number
  }

  export type Property_SimulationUpsertWithWhereUniqueWithoutSimulationInput = {
    where: Property_SimulationWhereUniqueInput
    update: XOR<Property_SimulationUpdateWithoutSimulationInput, Property_SimulationUncheckedUpdateWithoutSimulationInput>
    create: XOR<Property_SimulationCreateWithoutSimulationInput, Property_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type Property_SimulationUpdateWithWhereUniqueWithoutSimulationInput = {
    where: Property_SimulationWhereUniqueInput
    data: XOR<Property_SimulationUpdateWithoutSimulationInput, Property_SimulationUncheckedUpdateWithoutSimulationInput>
  }

  export type Property_SimulationUpdateManyWithWhereWithoutSimulationInput = {
    where: Property_SimulationScalarWhereInput
    data: XOR<Property_SimulationUpdateManyMutationInput, Property_SimulationUncheckedUpdateManyWithoutSimulationInput>
  }

  export type Property_SimulationScalarWhereInput = {
    AND?: Property_SimulationScalarWhereInput | Property_SimulationScalarWhereInput[]
    OR?: Property_SimulationScalarWhereInput[]
    NOT?: Property_SimulationScalarWhereInput | Property_SimulationScalarWhereInput[]
    simulationId?: IntFilter<"Property_Simulation"> | number
    propertyId?: IntFilter<"Property_Simulation"> | number
  }

  export type Transaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput = {
    where: Transaction_SimulationWhereUniqueInput
    update: XOR<Transaction_SimulationUpdateWithoutSimulationInput, Transaction_SimulationUncheckedUpdateWithoutSimulationInput>
    create: XOR<Transaction_SimulationCreateWithoutSimulationInput, Transaction_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type Transaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput = {
    where: Transaction_SimulationWhereUniqueInput
    data: XOR<Transaction_SimulationUpdateWithoutSimulationInput, Transaction_SimulationUncheckedUpdateWithoutSimulationInput>
  }

  export type Transaction_SimulationUpdateManyWithWhereWithoutSimulationInput = {
    where: Transaction_SimulationScalarWhereInput
    data: XOR<Transaction_SimulationUpdateManyMutationInput, Transaction_SimulationUncheckedUpdateManyWithoutSimulationInput>
  }

  export type Transaction_SimulationScalarWhereInput = {
    AND?: Transaction_SimulationScalarWhereInput | Transaction_SimulationScalarWhereInput[]
    OR?: Transaction_SimulationScalarWhereInput[]
    NOT?: Transaction_SimulationScalarWhereInput | Transaction_SimulationScalarWhereInput[]
    simulationId?: IntFilter<"Transaction_Simulation"> | number
    transactionId?: IntFilter<"Transaction_Simulation"> | number
  }

  export type Insurance_SimulationUpsertWithWhereUniqueWithoutSimulationInput = {
    where: Insurance_SimulationWhereUniqueInput
    update: XOR<Insurance_SimulationUpdateWithoutSimulationInput, Insurance_SimulationUncheckedUpdateWithoutSimulationInput>
    create: XOR<Insurance_SimulationCreateWithoutSimulationInput, Insurance_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type Insurance_SimulationUpdateWithWhereUniqueWithoutSimulationInput = {
    where: Insurance_SimulationWhereUniqueInput
    data: XOR<Insurance_SimulationUpdateWithoutSimulationInput, Insurance_SimulationUncheckedUpdateWithoutSimulationInput>
  }

  export type Insurance_SimulationUpdateManyWithWhereWithoutSimulationInput = {
    where: Insurance_SimulationScalarWhereInput
    data: XOR<Insurance_SimulationUpdateManyMutationInput, Insurance_SimulationUncheckedUpdateManyWithoutSimulationInput>
  }

  export type Insurance_SimulationScalarWhereInput = {
    AND?: Insurance_SimulationScalarWhereInput | Insurance_SimulationScalarWhereInput[]
    OR?: Insurance_SimulationScalarWhereInput[]
    NOT?: Insurance_SimulationScalarWhereInput | Insurance_SimulationScalarWhereInput[]
    simulationId?: IntFilter<"Insurance_Simulation"> | number
    insuranceId?: IntFilter<"Insurance_Simulation"> | number
  }

  export type PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutSimulationInput = {
    where: PeriodicTransaction_SimulationWhereUniqueInput
    update: XOR<PeriodicTransaction_SimulationUpdateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedUpdateWithoutSimulationInput>
    create: XOR<PeriodicTransaction_SimulationCreateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedCreateWithoutSimulationInput>
  }

  export type PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutSimulationInput = {
    where: PeriodicTransaction_SimulationWhereUniqueInput
    data: XOR<PeriodicTransaction_SimulationUpdateWithoutSimulationInput, PeriodicTransaction_SimulationUncheckedUpdateWithoutSimulationInput>
  }

  export type PeriodicTransaction_SimulationUpdateManyWithWhereWithoutSimulationInput = {
    where: PeriodicTransaction_SimulationScalarWhereInput
    data: XOR<PeriodicTransaction_SimulationUpdateManyMutationInput, PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationInput>
  }

  export type PeriodicTransaction_SimulationScalarWhereInput = {
    AND?: PeriodicTransaction_SimulationScalarWhereInput | PeriodicTransaction_SimulationScalarWhereInput[]
    OR?: PeriodicTransaction_SimulationScalarWhereInput[]
    NOT?: PeriodicTransaction_SimulationScalarWhereInput | PeriodicTransaction_SimulationScalarWhereInput[]
    simulationId?: IntFilter<"PeriodicTransaction_Simulation"> | number
    periodicTransactionId?: IntFilter<"PeriodicTransaction_Simulation"> | number
  }

  export type LiquidAsset_SimulationCreateWithoutAssetInput = {
    simulation: SimulationCreateNestedOneWithoutLiquidAssetsInput
  }

  export type LiquidAsset_SimulationUncheckedCreateWithoutAssetInput = {
    simulationId: number
  }

  export type LiquidAsset_SimulationCreateOrConnectWithoutAssetInput = {
    where: LiquidAsset_SimulationWhereUniqueInput
    create: XOR<LiquidAsset_SimulationCreateWithoutAssetInput, LiquidAsset_SimulationUncheckedCreateWithoutAssetInput>
  }

  export type LiquidAsset_SimulationCreateManyAssetInputEnvelope = {
    data: LiquidAsset_SimulationCreateManyAssetInput | LiquidAsset_SimulationCreateManyAssetInput[]
    skipDuplicates?: boolean
  }

  export type LiquidAsset_SimulationUpsertWithWhereUniqueWithoutAssetInput = {
    where: LiquidAsset_SimulationWhereUniqueInput
    update: XOR<LiquidAsset_SimulationUpdateWithoutAssetInput, LiquidAsset_SimulationUncheckedUpdateWithoutAssetInput>
    create: XOR<LiquidAsset_SimulationCreateWithoutAssetInput, LiquidAsset_SimulationUncheckedCreateWithoutAssetInput>
  }

  export type LiquidAsset_SimulationUpdateWithWhereUniqueWithoutAssetInput = {
    where: LiquidAsset_SimulationWhereUniqueInput
    data: XOR<LiquidAsset_SimulationUpdateWithoutAssetInput, LiquidAsset_SimulationUncheckedUpdateWithoutAssetInput>
  }

  export type LiquidAsset_SimulationUpdateManyWithWhereWithoutAssetInput = {
    where: LiquidAsset_SimulationScalarWhereInput
    data: XOR<LiquidAsset_SimulationUpdateManyMutationInput, LiquidAsset_SimulationUncheckedUpdateManyWithoutAssetInput>
  }

  export type PropertyFinancingCreateWithoutPropertyInput = {
    totalValue: Decimal | DecimalJsLike | number | string
    installments: number
    interest: Decimal | DecimalJsLike | number | string
    downPayment: Decimal | DecimalJsLike | number | string
  }

  export type PropertyFinancingUncheckedCreateWithoutPropertyInput = {
    id?: number
    totalValue: Decimal | DecimalJsLike | number | string
    installments: number
    interest: Decimal | DecimalJsLike | number | string
    downPayment: Decimal | DecimalJsLike | number | string
  }

  export type PropertyFinancingCreateOrConnectWithoutPropertyInput = {
    where: PropertyFinancingWhereUniqueInput
    create: XOR<PropertyFinancingCreateWithoutPropertyInput, PropertyFinancingUncheckedCreateWithoutPropertyInput>
  }

  export type Property_SimulationCreateWithoutPropertyInput = {
    simulation: SimulationCreateNestedOneWithoutPropertiesInput
  }

  export type Property_SimulationUncheckedCreateWithoutPropertyInput = {
    simulationId: number
  }

  export type Property_SimulationCreateOrConnectWithoutPropertyInput = {
    where: Property_SimulationWhereUniqueInput
    create: XOR<Property_SimulationCreateWithoutPropertyInput, Property_SimulationUncheckedCreateWithoutPropertyInput>
  }

  export type Property_SimulationCreateManyPropertyInputEnvelope = {
    data: Property_SimulationCreateManyPropertyInput | Property_SimulationCreateManyPropertyInput[]
    skipDuplicates?: boolean
  }

  export type PropertyFinancingUpsertWithoutPropertyInput = {
    update: XOR<PropertyFinancingUpdateWithoutPropertyInput, PropertyFinancingUncheckedUpdateWithoutPropertyInput>
    create: XOR<PropertyFinancingCreateWithoutPropertyInput, PropertyFinancingUncheckedCreateWithoutPropertyInput>
    where?: PropertyFinancingWhereInput
  }

  export type PropertyFinancingUpdateToOneWithWhereWithoutPropertyInput = {
    where?: PropertyFinancingWhereInput
    data: XOR<PropertyFinancingUpdateWithoutPropertyInput, PropertyFinancingUncheckedUpdateWithoutPropertyInput>
  }

  export type PropertyFinancingUpdateWithoutPropertyInput = {
    totalValue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    installments?: IntFieldUpdateOperationsInput | number
    interest?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type PropertyFinancingUncheckedUpdateWithoutPropertyInput = {
    id?: IntFieldUpdateOperationsInput | number
    totalValue?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    installments?: IntFieldUpdateOperationsInput | number
    interest?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    downPayment?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type Property_SimulationUpsertWithWhereUniqueWithoutPropertyInput = {
    where: Property_SimulationWhereUniqueInput
    update: XOR<Property_SimulationUpdateWithoutPropertyInput, Property_SimulationUncheckedUpdateWithoutPropertyInput>
    create: XOR<Property_SimulationCreateWithoutPropertyInput, Property_SimulationUncheckedCreateWithoutPropertyInput>
  }

  export type Property_SimulationUpdateWithWhereUniqueWithoutPropertyInput = {
    where: Property_SimulationWhereUniqueInput
    data: XOR<Property_SimulationUpdateWithoutPropertyInput, Property_SimulationUncheckedUpdateWithoutPropertyInput>
  }

  export type Property_SimulationUpdateManyWithWhereWithoutPropertyInput = {
    where: Property_SimulationScalarWhereInput
    data: XOR<Property_SimulationUpdateManyMutationInput, Property_SimulationUncheckedUpdateManyWithoutPropertyInput>
  }

  export type PropertyCreateWithoutFinancingInput = {
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    simulations?: Property_SimulationCreateNestedManyWithoutPropertyInput
  }

  export type PropertyUncheckedCreateWithoutFinancingInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    simulations?: Property_SimulationUncheckedCreateNestedManyWithoutPropertyInput
  }

  export type PropertyCreateOrConnectWithoutFinancingInput = {
    where: PropertyWhereUniqueInput
    create: XOR<PropertyCreateWithoutFinancingInput, PropertyUncheckedCreateWithoutFinancingInput>
  }

  export type PropertyUpsertWithoutFinancingInput = {
    update: XOR<PropertyUpdateWithoutFinancingInput, PropertyUncheckedUpdateWithoutFinancingInput>
    create: XOR<PropertyCreateWithoutFinancingInput, PropertyUncheckedCreateWithoutFinancingInput>
    where?: PropertyWhereInput
  }

  export type PropertyUpdateToOneWithWhereWithoutFinancingInput = {
    where?: PropertyWhereInput
    data: XOR<PropertyUpdateWithoutFinancingInput, PropertyUncheckedUpdateWithoutFinancingInput>
  }

  export type PropertyUpdateWithoutFinancingInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: Property_SimulationUpdateManyWithoutPropertyNestedInput
  }

  export type PropertyUncheckedUpdateWithoutFinancingInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: Property_SimulationUncheckedUpdateManyWithoutPropertyNestedInput
  }

  export type PeriodicTransactionCreateWithoutTransactionInput = {
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutPeriodicTransactionInput
  }

  export type PeriodicTransactionUncheckedCreateWithoutTransactionInput = {
    id?: number
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutPeriodicTransactionInput
  }

  export type PeriodicTransactionCreateOrConnectWithoutTransactionInput = {
    where: PeriodicTransactionWhereUniqueInput
    create: XOR<PeriodicTransactionCreateWithoutTransactionInput, PeriodicTransactionUncheckedCreateWithoutTransactionInput>
  }

  export type Transaction_SimulationCreateWithoutTransactionInput = {
    simulation: SimulationCreateNestedOneWithoutTransactionsInput
  }

  export type Transaction_SimulationUncheckedCreateWithoutTransactionInput = {
    simulationId: number
  }

  export type Transaction_SimulationCreateOrConnectWithoutTransactionInput = {
    where: Transaction_SimulationWhereUniqueInput
    create: XOR<Transaction_SimulationCreateWithoutTransactionInput, Transaction_SimulationUncheckedCreateWithoutTransactionInput>
  }

  export type Transaction_SimulationCreateManyTransactionInputEnvelope = {
    data: Transaction_SimulationCreateManyTransactionInput | Transaction_SimulationCreateManyTransactionInput[]
    skipDuplicates?: boolean
  }

  export type PeriodicTransactionUpsertWithoutTransactionInput = {
    update: XOR<PeriodicTransactionUpdateWithoutTransactionInput, PeriodicTransactionUncheckedUpdateWithoutTransactionInput>
    create: XOR<PeriodicTransactionCreateWithoutTransactionInput, PeriodicTransactionUncheckedCreateWithoutTransactionInput>
    where?: PeriodicTransactionWhereInput
  }

  export type PeriodicTransactionUpdateToOneWithWhereWithoutTransactionInput = {
    where?: PeriodicTransactionWhereInput
    data: XOR<PeriodicTransactionUpdateWithoutTransactionInput, PeriodicTransactionUncheckedUpdateWithoutTransactionInput>
  }

  export type PeriodicTransactionUpdateWithoutTransactionInput = {
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutPeriodicTransactionNestedInput
  }

  export type PeriodicTransactionUncheckedUpdateWithoutTransactionInput = {
    id?: IntFieldUpdateOperationsInput | number
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutPeriodicTransactionNestedInput
  }

  export type Transaction_SimulationUpsertWithWhereUniqueWithoutTransactionInput = {
    where: Transaction_SimulationWhereUniqueInput
    update: XOR<Transaction_SimulationUpdateWithoutTransactionInput, Transaction_SimulationUncheckedUpdateWithoutTransactionInput>
    create: XOR<Transaction_SimulationCreateWithoutTransactionInput, Transaction_SimulationUncheckedCreateWithoutTransactionInput>
  }

  export type Transaction_SimulationUpdateWithWhereUniqueWithoutTransactionInput = {
    where: Transaction_SimulationWhereUniqueInput
    data: XOR<Transaction_SimulationUpdateWithoutTransactionInput, Transaction_SimulationUncheckedUpdateWithoutTransactionInput>
  }

  export type Transaction_SimulationUpdateManyWithWhereWithoutTransactionInput = {
    where: Transaction_SimulationScalarWhereInput
    data: XOR<Transaction_SimulationUpdateManyMutationInput, Transaction_SimulationUncheckedUpdateManyWithoutTransactionInput>
  }

  export type TransactionCreateWithoutPeriod_dataInput = {
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    simulations?: Transaction_SimulationCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutPeriod_dataInput = {
    id?: number
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    simulations?: Transaction_SimulationUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutPeriod_dataInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutPeriod_dataInput, TransactionUncheckedCreateWithoutPeriod_dataInput>
  }

  export type PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput = {
    simulation: SimulationCreateNestedOneWithoutPeriodicTransaction_SimulationInput
  }

  export type PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput = {
    simulationId: number
  }

  export type PeriodicTransaction_SimulationCreateOrConnectWithoutPeriodicTransactionInput = {
    where: PeriodicTransaction_SimulationWhereUniqueInput
    create: XOR<PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput>
  }

  export type PeriodicTransaction_SimulationCreateManyPeriodicTransactionInputEnvelope = {
    data: PeriodicTransaction_SimulationCreateManyPeriodicTransactionInput | PeriodicTransaction_SimulationCreateManyPeriodicTransactionInput[]
    skipDuplicates?: boolean
  }

  export type TransactionUpsertWithoutPeriod_dataInput = {
    update: XOR<TransactionUpdateWithoutPeriod_dataInput, TransactionUncheckedUpdateWithoutPeriod_dataInput>
    create: XOR<TransactionCreateWithoutPeriod_dataInput, TransactionUncheckedCreateWithoutPeriod_dataInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutPeriod_dataInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutPeriod_dataInput, TransactionUncheckedUpdateWithoutPeriod_dataInput>
  }

  export type TransactionUpdateWithoutPeriod_dataInput = {
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: Transaction_SimulationUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutPeriod_dataInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    simulations?: Transaction_SimulationUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type PeriodicTransaction_SimulationUpsertWithWhereUniqueWithoutPeriodicTransactionInput = {
    where: PeriodicTransaction_SimulationWhereUniqueInput
    update: XOR<PeriodicTransaction_SimulationUpdateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedUpdateWithoutPeriodicTransactionInput>
    create: XOR<PeriodicTransaction_SimulationCreateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedCreateWithoutPeriodicTransactionInput>
  }

  export type PeriodicTransaction_SimulationUpdateWithWhereUniqueWithoutPeriodicTransactionInput = {
    where: PeriodicTransaction_SimulationWhereUniqueInput
    data: XOR<PeriodicTransaction_SimulationUpdateWithoutPeriodicTransactionInput, PeriodicTransaction_SimulationUncheckedUpdateWithoutPeriodicTransactionInput>
  }

  export type PeriodicTransaction_SimulationUpdateManyWithWhereWithoutPeriodicTransactionInput = {
    where: PeriodicTransaction_SimulationScalarWhereInput
    data: XOR<PeriodicTransaction_SimulationUpdateManyMutationInput, PeriodicTransaction_SimulationUncheckedUpdateManyWithoutPeriodicTransactionInput>
  }

  export type Insurance_SimulationCreateWithoutInsuranceInput = {
    simulation: SimulationCreateNestedOneWithoutInsurancesInput
  }

  export type Insurance_SimulationUncheckedCreateWithoutInsuranceInput = {
    simulationId: number
  }

  export type Insurance_SimulationCreateOrConnectWithoutInsuranceInput = {
    where: Insurance_SimulationWhereUniqueInput
    create: XOR<Insurance_SimulationCreateWithoutInsuranceInput, Insurance_SimulationUncheckedCreateWithoutInsuranceInput>
  }

  export type Insurance_SimulationCreateManyInsuranceInputEnvelope = {
    data: Insurance_SimulationCreateManyInsuranceInput | Insurance_SimulationCreateManyInsuranceInput[]
    skipDuplicates?: boolean
  }

  export type Insurance_SimulationUpsertWithWhereUniqueWithoutInsuranceInput = {
    where: Insurance_SimulationWhereUniqueInput
    update: XOR<Insurance_SimulationUpdateWithoutInsuranceInput, Insurance_SimulationUncheckedUpdateWithoutInsuranceInput>
    create: XOR<Insurance_SimulationCreateWithoutInsuranceInput, Insurance_SimulationUncheckedCreateWithoutInsuranceInput>
  }

  export type Insurance_SimulationUpdateWithWhereUniqueWithoutInsuranceInput = {
    where: Insurance_SimulationWhereUniqueInput
    data: XOR<Insurance_SimulationUpdateWithoutInsuranceInput, Insurance_SimulationUncheckedUpdateWithoutInsuranceInput>
  }

  export type Insurance_SimulationUpdateManyWithWhereWithoutInsuranceInput = {
    where: Insurance_SimulationScalarWhereInput
    data: XOR<Insurance_SimulationUpdateManyMutationInput, Insurance_SimulationUncheckedUpdateManyWithoutInsuranceInput>
  }

  export type SimulationCreateWithoutInsurancesInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutInsurancesInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutInsurancesInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutInsurancesInput, SimulationUncheckedCreateWithoutInsurancesInput>
  }

  export type InsuranceCreateWithoutSimulationsInput = {
    name: string
    type: $Enums.InsuranceType
    premium: Decimal | DecimalJsLike | number | string
    insured_value: Decimal | DecimalJsLike | number | string
    start_date: Date | string
    end_date?: Date | string | null
  }

  export type InsuranceUncheckedCreateWithoutSimulationsInput = {
    id?: number
    name: string
    type: $Enums.InsuranceType
    premium: Decimal | DecimalJsLike | number | string
    insured_value: Decimal | DecimalJsLike | number | string
    start_date: Date | string
    end_date?: Date | string | null
  }

  export type InsuranceCreateOrConnectWithoutSimulationsInput = {
    where: InsuranceWhereUniqueInput
    create: XOR<InsuranceCreateWithoutSimulationsInput, InsuranceUncheckedCreateWithoutSimulationsInput>
  }

  export type SimulationUpsertWithoutInsurancesInput = {
    update: XOR<SimulationUpdateWithoutInsurancesInput, SimulationUncheckedUpdateWithoutInsurancesInput>
    create: XOR<SimulationCreateWithoutInsurancesInput, SimulationUncheckedCreateWithoutInsurancesInput>
    where?: SimulationWhereInput
  }

  export type SimulationUpdateToOneWithWhereWithoutInsurancesInput = {
    where?: SimulationWhereInput
    data: XOR<SimulationUpdateWithoutInsurancesInput, SimulationUncheckedUpdateWithoutInsurancesInput>
  }

  export type SimulationUpdateWithoutInsurancesInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutInsurancesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type InsuranceUpsertWithoutSimulationsInput = {
    update: XOR<InsuranceUpdateWithoutSimulationsInput, InsuranceUncheckedUpdateWithoutSimulationsInput>
    create: XOR<InsuranceCreateWithoutSimulationsInput, InsuranceUncheckedCreateWithoutSimulationsInput>
    where?: InsuranceWhereInput
  }

  export type InsuranceUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: InsuranceWhereInput
    data: XOR<InsuranceUpdateWithoutSimulationsInput, InsuranceUncheckedUpdateWithoutSimulationsInput>
  }

  export type InsuranceUpdateWithoutSimulationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumInsuranceTypeFieldUpdateOperationsInput | $Enums.InsuranceType
    premium?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type InsuranceUncheckedUpdateWithoutSimulationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumInsuranceTypeFieldUpdateOperationsInput | $Enums.InsuranceType
    premium?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    insured_value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SimulationCreateWithoutTransactionsInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutTransactionsInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutTransactionsInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutTransactionsInput, SimulationUncheckedCreateWithoutTransactionsInput>
  }

  export type TransactionCreateWithoutSimulationsInput = {
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    period_data?: PeriodicTransactionCreateNestedOneWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutSimulationsInput = {
    id?: number
    type: $Enums.TransactionType
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    period_data?: PeriodicTransactionUncheckedCreateNestedOneWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutSimulationsInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutSimulationsInput, TransactionUncheckedCreateWithoutSimulationsInput>
  }

  export type SimulationUpsertWithoutTransactionsInput = {
    update: XOR<SimulationUpdateWithoutTransactionsInput, SimulationUncheckedUpdateWithoutTransactionsInput>
    create: XOR<SimulationCreateWithoutTransactionsInput, SimulationUncheckedCreateWithoutTransactionsInput>
    where?: SimulationWhereInput
  }

  export type SimulationUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: SimulationWhereInput
    data: XOR<SimulationUpdateWithoutTransactionsInput, SimulationUncheckedUpdateWithoutTransactionsInput>
  }

  export type SimulationUpdateWithoutTransactionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutTransactionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type TransactionUpsertWithoutSimulationsInput = {
    update: XOR<TransactionUpdateWithoutSimulationsInput, TransactionUncheckedUpdateWithoutSimulationsInput>
    create: XOR<TransactionCreateWithoutSimulationsInput, TransactionUncheckedCreateWithoutSimulationsInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutSimulationsInput, TransactionUncheckedUpdateWithoutSimulationsInput>
  }

  export type TransactionUpdateWithoutSimulationsInput = {
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period_data?: PeriodicTransactionUpdateOneWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutSimulationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: EnumTransactionTypeFieldUpdateOperationsInput | $Enums.TransactionType
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    period_data?: PeriodicTransactionUncheckedUpdateOneWithoutTransactionNestedInput
  }

  export type SimulationCreateWithoutLiquidAssetsInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutLiquidAssetsInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutLiquidAssetsInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutLiquidAssetsInput, SimulationUncheckedCreateWithoutLiquidAssetsInput>
  }

  export type LiquidAssetCreateWithoutSimulationsInput = {
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
  }

  export type LiquidAssetUncheckedCreateWithoutSimulationsInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
  }

  export type LiquidAssetCreateOrConnectWithoutSimulationsInput = {
    where: LiquidAssetWhereUniqueInput
    create: XOR<LiquidAssetCreateWithoutSimulationsInput, LiquidAssetUncheckedCreateWithoutSimulationsInput>
  }

  export type SimulationUpsertWithoutLiquidAssetsInput = {
    update: XOR<SimulationUpdateWithoutLiquidAssetsInput, SimulationUncheckedUpdateWithoutLiquidAssetsInput>
    create: XOR<SimulationCreateWithoutLiquidAssetsInput, SimulationUncheckedCreateWithoutLiquidAssetsInput>
    where?: SimulationWhereInput
  }

  export type SimulationUpdateToOneWithWhereWithoutLiquidAssetsInput = {
    where?: SimulationWhereInput
    data: XOR<SimulationUpdateWithoutLiquidAssetsInput, SimulationUncheckedUpdateWithoutLiquidAssetsInput>
  }

  export type SimulationUpdateWithoutLiquidAssetsInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutLiquidAssetsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type LiquidAssetUpsertWithoutSimulationsInput = {
    update: XOR<LiquidAssetUpdateWithoutSimulationsInput, LiquidAssetUncheckedUpdateWithoutSimulationsInput>
    create: XOR<LiquidAssetCreateWithoutSimulationsInput, LiquidAssetUncheckedCreateWithoutSimulationsInput>
    where?: LiquidAssetWhereInput
  }

  export type LiquidAssetUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: LiquidAssetWhereInput
    data: XOR<LiquidAssetUpdateWithoutSimulationsInput, LiquidAssetUncheckedUpdateWithoutSimulationsInput>
  }

  export type LiquidAssetUpdateWithoutSimulationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LiquidAssetUncheckedUpdateWithoutSimulationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SimulationCreateWithoutPropertiesInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutPropertiesInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutPropertiesInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutPropertiesInput, SimulationUncheckedCreateWithoutPropertiesInput>
  }

  export type PropertyCreateWithoutSimulationsInput = {
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    financing?: PropertyFinancingCreateNestedOneWithoutPropertyInput
  }

  export type PropertyUncheckedCreateWithoutSimulationsInput = {
    id?: number
    name: string
    value: Decimal | DecimalJsLike | number | string
    date?: Date | string
    financingId?: number | null
  }

  export type PropertyCreateOrConnectWithoutSimulationsInput = {
    where: PropertyWhereUniqueInput
    create: XOR<PropertyCreateWithoutSimulationsInput, PropertyUncheckedCreateWithoutSimulationsInput>
  }

  export type SimulationUpsertWithoutPropertiesInput = {
    update: XOR<SimulationUpdateWithoutPropertiesInput, SimulationUncheckedUpdateWithoutPropertiesInput>
    create: XOR<SimulationCreateWithoutPropertiesInput, SimulationUncheckedCreateWithoutPropertiesInput>
    where?: SimulationWhereInput
  }

  export type SimulationUpdateToOneWithWhereWithoutPropertiesInput = {
    where?: SimulationWhereInput
    data: XOR<SimulationUpdateWithoutPropertiesInput, SimulationUncheckedUpdateWithoutPropertiesInput>
  }

  export type SimulationUpdateWithoutPropertiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutPropertiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type PropertyUpsertWithoutSimulationsInput = {
    update: XOR<PropertyUpdateWithoutSimulationsInput, PropertyUncheckedUpdateWithoutSimulationsInput>
    create: XOR<PropertyCreateWithoutSimulationsInput, PropertyUncheckedCreateWithoutSimulationsInput>
    where?: PropertyWhereInput
  }

  export type PropertyUpdateToOneWithWhereWithoutSimulationsInput = {
    where?: PropertyWhereInput
    data: XOR<PropertyUpdateWithoutSimulationsInput, PropertyUncheckedUpdateWithoutSimulationsInput>
  }

  export type PropertyUpdateWithoutSimulationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    financing?: PropertyFinancingUpdateOneWithoutPropertyNestedInput
  }

  export type PropertyUncheckedUpdateWithoutSimulationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    financingId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SimulationCreateWithoutPeriodicTransaction_SimulationInput = {
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parent?: SimulationCreateNestedOneWithoutChildrenInput
    children?: SimulationCreateNestedManyWithoutParentInput
    user: UserCreateNestedOneWithoutSimulationsInput
    liquidAssets?: LiquidAsset_SimulationCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationCreateNestedManyWithoutSimulationInput
  }

  export type SimulationUncheckedCreateWithoutPeriodicTransaction_SimulationInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
    userId: number
    children?: SimulationUncheckedCreateNestedManyWithoutParentInput
    liquidAssets?: LiquidAsset_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    properties?: Property_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    transactions?: Transaction_SimulationUncheckedCreateNestedManyWithoutSimulationInput
    insurances?: Insurance_SimulationUncheckedCreateNestedManyWithoutSimulationInput
  }

  export type SimulationCreateOrConnectWithoutPeriodicTransaction_SimulationInput = {
    where: SimulationWhereUniqueInput
    create: XOR<SimulationCreateWithoutPeriodicTransaction_SimulationInput, SimulationUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
  }

  export type PeriodicTransactionCreateWithoutPeriodicTransaction_SimulationInput = {
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    transaction: TransactionCreateNestedOneWithoutPeriod_dataInput
  }

  export type PeriodicTransactionUncheckedCreateWithoutPeriodicTransaction_SimulationInput = {
    id?: number
    frequency: $Enums.Frequency
    start_date: Date | string
    end_date?: Date | string | null
    transactionId: number
  }

  export type PeriodicTransactionCreateOrConnectWithoutPeriodicTransaction_SimulationInput = {
    where: PeriodicTransactionWhereUniqueInput
    create: XOR<PeriodicTransactionCreateWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
  }

  export type SimulationUpsertWithoutPeriodicTransaction_SimulationInput = {
    update: XOR<SimulationUpdateWithoutPeriodicTransaction_SimulationInput, SimulationUncheckedUpdateWithoutPeriodicTransaction_SimulationInput>
    create: XOR<SimulationCreateWithoutPeriodicTransaction_SimulationInput, SimulationUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
    where?: SimulationWhereInput
  }

  export type SimulationUpdateToOneWithWhereWithoutPeriodicTransaction_SimulationInput = {
    where?: SimulationWhereInput
    data: XOR<SimulationUpdateWithoutPeriodicTransaction_SimulationInput, SimulationUncheckedUpdateWithoutPeriodicTransaction_SimulationInput>
  }

  export type SimulationUpdateWithoutPeriodicTransaction_SimulationInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutPeriodicTransaction_SimulationInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type PeriodicTransactionUpsertWithoutPeriodicTransaction_SimulationInput = {
    update: XOR<PeriodicTransactionUpdateWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUncheckedUpdateWithoutPeriodicTransaction_SimulationInput>
    create: XOR<PeriodicTransactionCreateWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUncheckedCreateWithoutPeriodicTransaction_SimulationInput>
    where?: PeriodicTransactionWhereInput
  }

  export type PeriodicTransactionUpdateToOneWithWhereWithoutPeriodicTransaction_SimulationInput = {
    where?: PeriodicTransactionWhereInput
    data: XOR<PeriodicTransactionUpdateWithoutPeriodicTransaction_SimulationInput, PeriodicTransactionUncheckedUpdateWithoutPeriodicTransaction_SimulationInput>
  }

  export type PeriodicTransactionUpdateWithoutPeriodicTransaction_SimulationInput = {
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction?: TransactionUpdateOneRequiredWithoutPeriod_dataNestedInput
  }

  export type PeriodicTransactionUncheckedUpdateWithoutPeriodicTransaction_SimulationInput = {
    id?: IntFieldUpdateOperationsInput | number
    frequency?: EnumFrequencyFieldUpdateOperationsInput | $Enums.Frequency
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transactionId?: IntFieldUpdateOperationsInput | number
  }

  export type SimulationCreateManyUserInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    parentId?: number | null
  }

  export type SimulationUpdateWithoutUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parent?: SimulationUpdateOneWithoutChildrenNestedInput
    children?: SimulationUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SimulationCreateManyParentInput = {
    id?: number
    name: string
    start_date?: Date | string
    type: $Enums.SimulationType
    userId: number
  }

  export type LiquidAsset_SimulationCreateManySimulationInput = {
    liquidAssetId: number
  }

  export type Property_SimulationCreateManySimulationInput = {
    propertyId: number
  }

  export type Transaction_SimulationCreateManySimulationInput = {
    transactionId: number
  }

  export type Insurance_SimulationCreateManySimulationInput = {
    insuranceId: number
  }

  export type PeriodicTransaction_SimulationCreateManySimulationInput = {
    periodicTransactionId: number
  }

  export type SimulationUpdateWithoutParentInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    children?: SimulationUpdateManyWithoutParentNestedInput
    user?: UserUpdateOneRequiredWithoutSimulationsNestedInput
    liquidAssets?: LiquidAsset_SimulationUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateWithoutParentInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    userId?: IntFieldUpdateOperationsInput | number
    children?: SimulationUncheckedUpdateManyWithoutParentNestedInput
    liquidAssets?: LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    properties?: Property_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    transactions?: Transaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    insurances?: Insurance_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
    PeriodicTransaction_Simulation?: PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationNestedInput
  }

  export type SimulationUncheckedUpdateManyWithoutParentInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumSimulationTypeFieldUpdateOperationsInput | $Enums.SimulationType
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAsset_SimulationUpdateWithoutSimulationInput = {
    asset?: LiquidAssetUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type LiquidAsset_SimulationUncheckedUpdateWithoutSimulationInput = {
    liquidAssetId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAsset_SimulationUncheckedUpdateManyWithoutSimulationInput = {
    liquidAssetId?: IntFieldUpdateOperationsInput | number
  }

  export type Property_SimulationUpdateWithoutSimulationInput = {
    property?: PropertyUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type Property_SimulationUncheckedUpdateWithoutSimulationInput = {
    propertyId?: IntFieldUpdateOperationsInput | number
  }

  export type Property_SimulationUncheckedUpdateManyWithoutSimulationInput = {
    propertyId?: IntFieldUpdateOperationsInput | number
  }

  export type Transaction_SimulationUpdateWithoutSimulationInput = {
    transaction?: TransactionUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type Transaction_SimulationUncheckedUpdateWithoutSimulationInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
  }

  export type Transaction_SimulationUncheckedUpdateManyWithoutSimulationInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
  }

  export type Insurance_SimulationUpdateWithoutSimulationInput = {
    insurance?: InsuranceUpdateOneRequiredWithoutSimulationsNestedInput
  }

  export type Insurance_SimulationUncheckedUpdateWithoutSimulationInput = {
    insuranceId?: IntFieldUpdateOperationsInput | number
  }

  export type Insurance_SimulationUncheckedUpdateManyWithoutSimulationInput = {
    insuranceId?: IntFieldUpdateOperationsInput | number
  }

  export type PeriodicTransaction_SimulationUpdateWithoutSimulationInput = {
    periodicTransaction?: PeriodicTransactionUpdateOneRequiredWithoutPeriodicTransaction_SimulationNestedInput
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateWithoutSimulationInput = {
    periodicTransactionId?: IntFieldUpdateOperationsInput | number
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateManyWithoutSimulationInput = {
    periodicTransactionId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAsset_SimulationCreateManyAssetInput = {
    simulationId: number
  }

  export type LiquidAsset_SimulationUpdateWithoutAssetInput = {
    simulation?: SimulationUpdateOneRequiredWithoutLiquidAssetsNestedInput
  }

  export type LiquidAsset_SimulationUncheckedUpdateWithoutAssetInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type LiquidAsset_SimulationUncheckedUpdateManyWithoutAssetInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type Property_SimulationCreateManyPropertyInput = {
    simulationId: number
  }

  export type Property_SimulationUpdateWithoutPropertyInput = {
    simulation?: SimulationUpdateOneRequiredWithoutPropertiesNestedInput
  }

  export type Property_SimulationUncheckedUpdateWithoutPropertyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type Property_SimulationUncheckedUpdateManyWithoutPropertyInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type Transaction_SimulationCreateManyTransactionInput = {
    simulationId: number
  }

  export type Transaction_SimulationUpdateWithoutTransactionInput = {
    simulation?: SimulationUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type Transaction_SimulationUncheckedUpdateWithoutTransactionInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type Transaction_SimulationUncheckedUpdateManyWithoutTransactionInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type PeriodicTransaction_SimulationCreateManyPeriodicTransactionInput = {
    simulationId: number
  }

  export type PeriodicTransaction_SimulationUpdateWithoutPeriodicTransactionInput = {
    simulation?: SimulationUpdateOneRequiredWithoutPeriodicTransaction_SimulationNestedInput
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateWithoutPeriodicTransactionInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type PeriodicTransaction_SimulationUncheckedUpdateManyWithoutPeriodicTransactionInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type Insurance_SimulationCreateManyInsuranceInput = {
    simulationId: number
  }

  export type Insurance_SimulationUpdateWithoutInsuranceInput = {
    simulation?: SimulationUpdateOneRequiredWithoutInsurancesNestedInput
  }

  export type Insurance_SimulationUncheckedUpdateWithoutInsuranceInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }

  export type Insurance_SimulationUncheckedUpdateManyWithoutInsuranceInput = {
    simulationId?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}