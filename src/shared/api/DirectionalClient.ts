import ky, { Options } from "ky";

function isIncludedForbiddenWord(str: string) {
  return /(캄보디아|프놈펜|불법체류|텔레그램)/gm.test(str);
}

export class DirectionalClient {
  public serverUrl = "https://fe-hiring-rest-api.vercel.app";
  private api;

  constructor(params?: { accessToken: string }) {
    const headers: Options["headers"] = params
      ? { Authorization: `Bearer ${params.accessToken}` }
      : undefined;

    const defaultOptions: Options = {
      retry: 0,
      prefixUrl: this.serverUrl,
      headers: headers,
      hooks: {
        beforeError: [
          async (error) => {
            const { response } = error;

            if (response && response.body) {
              try {
                const json = (await response.json()) as any;

                if (typeof json === "object" && "message" in json) {
                  return {
                    ...error,
                    error: json,
                    status: response.status,
                  };
                }
              } catch {}
            }

            return error;
          },
        ],
      },
    };

    defaultOptions.cache = "no-cache";

    this.api = ky.create(defaultOptions);
  }

  getHealth() {
    return this.api.get("health").json<HealthCheck>();
  }

  /**
   * 로그인 (JWT 발급)
   */
  postAuthLogin(credential: LoginRequest) {
    return this.api
      .post("auth/login", {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credential),
      })
      .json<LoginResponse>();
  }

  /**
   * 양방향 커서 기반 페이지네이션(prevCursor/nextCursor)을 지원합니다. prev/next를 동시에 전달할 수 없습니다.
   */
  getPosts(params: PostSelectRequest) {
    const searchParams = new URLSearchParams();

    if (params.limit)
      searchParams.set(
        "limit",
        String(Math.max(1, Math.min(params.limit, 100))),
      );
    if (params.prevCursor) searchParams.set("prevCursor", params.prevCursor);
    if (params.nextCursor) searchParams.set("nextCursor", params.nextCursor);
    if (params.sort) searchParams.set("sort", params.sort);
    if (params.order) searchParams.set("order", params.order);
    if (params.category) searchParams.set("category", params.category);
    if (params.from) searchParams.set("from", params.from);
    if (params.to) searchParams.set("to", params.to);
    if (params.search) searchParams.set("search", params.search);

    return this.api
      .get("posts", {
        searchParams,
      })
      .json<PostListResponse>();
  }

  /**
   * 포스트 작성 (본인)
   */
  postPosts(params: PostCreateRequest) {
    if (
      // isIncludedForbiddenWord(params.title) ||
      isIncludedForbiddenWord(params.body)
      // isIncludedForbiddenWord(params.category) ||
      // params.tags.some(isIncludedForbiddenWord)
    ) {
      throw "금칙어가 포함되어 있습니다.";
    }

    // 태그 목록 (중복 제거, 최대 5개, 각 24자 이내)
    const tags = [...new Set(params.tags.map((tag) => tag.slice(0, 24)))].slice(
      0,
      5,
    );
    const post = {
      // 게시글 제목 (최대 80자)
      title: params.title.slice(0, 80),
      // 게시글 본문 (최대 2000자, 금칙어 필터 적용)
      body: params.body.slice(0, 2000),
      // 카테고리 (NOTICE, QNA, FREE)
      category: params.category,
      // 태그 목록 (중복 제거, 최대 5개, 각 24자 이내)
      tags: tags,
    } satisfies PostCreateRequest;

    return this.api
      .post("posts", {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(post),
      })
      .json<Post>();
  }

  /**
   * JWT 소유자의 모든 포스트를 삭제합니다.
   */
  deletePosts() {
    return this.api.delete("posts").json<DeleteResponse>();
  }

  /**
   * 포스트 단건 (본인 것만)
   */
  getPostById(id: string) {
    return this.api.get(`posts/${id}`).json<Post>();
  }

  /**
   * 필요한 필드만 부분 업데이트합니다. 최소 1개 필드가 필요합니다.
   */
  patchPostById(id: string, params: PostUpdateRequest) {
    if (
      // (params.title && isIncludedForbiddenWord(params.title)) ||
      params.body &&
      isIncludedForbiddenWord(params.body)
      // (params.category && isIncludedForbiddenWord(params.category)) ||
      // (Array.isArray(params.tags) && params.tags.some(isIncludedForbiddenWord))
    ) {
      throw "금칙어가 포함되어 있습니다.";
    }

    const body: PostUpdateRequest = {};

    // 태그 목록 (중복 제거, 최대 5개, 각 24자 이내)
    const tags = params?.tags
      ? [...new Set(params.tags.map((tag) => tag.slice(0, 24)))].slice(0, 5)
      : null;

    if (params.title) body.title = params.title.slice(0, 80);
    if (params.body) body.body = params.body.slice(0, 2000);
    if (params.category) body.category = params.category;
    if (tags) body.tags = tags;

    return this.api
      .patch(`posts/${id}`, {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      .json<Post>();
  }

  /**
   * 포스트 삭제 (본인 것만)
   */
  deletePostById(id: string) {
    return this.api.delete(`posts/${id}`).json<DeleteResponse>();
  }

  /**
   * 고정 Mock 데이터 N건 반환 (기본 300, 최대 500)
   */
  getMockPosts(count: number) {
    const searchParams = new URLSearchParams({ count: String(count) });

    return this.api
      .get("mock/posts", {
        searchParams: searchParams,
      })
      .json<MockPostListResponse>();
  }

  /**
   * 바/도넛 차트용 인기 간식 브랜드 분포 목업
   */
  getMockTopCoffeeBrands() {
    return this.api
      .get("mock/top-coffee-brands")
      .json<TopCoffeeBrandsResponse>();
  }

  /**
   * 바/도넛 차트용 인기 간식 브랜드 분포 목업
   */
  getMockPopularSnackBrands() {
    return this.api
      .get("mock/popular-snack-brands")
      .json<PopularSnackBrandsResponse>();
  }

  /**
   * 스택형 바/면적 차트용 주간 무드 트렌드 목업
   */
  getMockWeeklyMoodTrend() {
    return this.api
      .get("mock/weekly-mood-trend")
      .json<WeeklyMoodTrendResponse>();
  }

  /**
   * 스택형 바/면적 차트용 주간 운동 트렌드 목업
   */
  getMockWeeklyWorkoutTrend() {
    return this.api
      .get("mock/weekly-workout-trend")
      .json<WeeklyWorkoutTrendResponse>();
  }

  /**
   * 멀티라인 차트용 팀별 커피 소비/버그/생산성 목업
   */
  getMockCoffeeConsumption() {
    return this.api
      .get("mock/coffee-consumption")
      .json<CoffeeConsumptionResponse>();
  }

  /**
   * 멀티라인 차트용 부서별 간식 영향 목업
   */
  getMockPopularSnackBrand() {
    return this.api.get("mock/snack-impact").json<SnackImpactResponse>();
  }
}

export type Category = "NOTICE" | "QNA" | "FREE";
export type SortField = "createdAt" | "title";
export type SortOrder = "asc" | "desc";
export type Tags = string[];

export interface HealthCheck {
  ok: boolean;
}

export interface User {
  id: string;
  email: string;
}

export interface Post {
  id: string;
  userId: string;
  title: string;
  body: string;
  category: Category;
  tags: Tags;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface PostSelectRequest {
  limit?: number;
  prevCursor?: string;
  nextCursor?: string;
  sort?: SortField;
  order?: SortOrder;
  category?: Category;
  from?: string;
  to?: string;
  search?: string;
}

export interface PostCreateRequest {
  title: string;
  body: string;
  category: Category;
  tags: Tags;
}

export interface PostUpdateRequest {
  title?: string;
  body?: string;
  category?: Category;
  tags?: Tags;
}

export interface PostListResponse {
  items: Post[];
  nextCursor: string | null;
  prevCursor: string | null;
}

export interface MockPostListResponse {
  items: Post[];
  count: number;
}

export interface CoffeeDataPoint {
  cups: number;
  bugs: number;
  productivity: number;
}

export interface CoffeeTeam {
  team: string;
  series: CoffeeDataPoint[];
}

export interface CoffeeConsumptionResponse {
  teams: CoffeeTeam[];
}

export interface WeeklyMoodItem {
  week: string;
  happy: number;
  tired: number;
  stressed: number;
}

export type WeeklyMoodTrendResponse = Array<WeeklyMoodItem>;

export interface TopCoffeeBrandItem {
  brand: string;
  popularity: number;
}

export type TopCoffeeBrandsResponse = Array<TopCoffeeBrandItem>;

export interface DeleteResponse {
  ok: boolean;
  deleted: number;
}

export interface SnackImpactDataPoint {
  snacks: number;
  meetingsMissed: number;
  morale: number;
}

export interface SnackImpactDepartment {
  name: string;
  metrics: SnackImpactDataPoint[];
}

export interface SnackImpactResponse {
  departments: SnackImpactDepartment[];
}

export interface WeeklyWorkoutItem {
  week: string;
  running: number;
  cycling: number;
  stretching: number;
}

export type WeeklyWorkoutTrendResponse = Array<WeeklyWorkoutItem>;

export interface PopularSnackBrandItem {
  name: string;
  share: number;
}

export type PopularSnackBrandsResponse = Array<PopularSnackBrandItem>;
