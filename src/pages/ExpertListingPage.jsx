import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useGetExpertsQuery } from "@/features/api/apiSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ExpertListingPage() {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const { data, isLoading, isError, error, isFetching } = useGetExpertsQuery({
    page,
    limit: 6,
    search,
    category: category === "all" ? "" : category,
  });

  const experts = data?.data || [];
  const pagination = data?.pagination;

  const categories = useMemo(() => {
    const fromData = experts.map((expert) => expert.category);
    return ["all", ...Array.from(new Set(fromData))];
  }, [experts]);

  const onSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchText.trim());
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Find an Expert</h1>
        <p className="text-sm text-muted-foreground">
          Book real-time consultation slots with trusted experts.
        </p>
      </div>

      <form
        onSubmit={onSearch}
        className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-[1fr_220px_auto]"
      >
        <Input
          placeholder="Search by expert name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Select
          value={category}
          onValueChange={(value) => {
            setPage(1);
            setCategory(value);
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((item) => (
              <SelectItem value={item} key={item}>
                {item === "all" ? "All Categories" : item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit">Search</Button>
      </form>

      {isLoading ? <p className="text-sm">Loading experts...</p> : null}

      {isError ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error?.data?.message || "Failed to fetch experts."}
        </div>
      ) : null}

      {!isLoading && !isError && experts.length === 0 ? (
        <div className="rounded-md border bg-white p-4 text-sm">
          No experts found for your filters.
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {experts.map((expert) => (
          <Card key={expert._id} className="bg-white">
            <CardHeader>
              <CardTitle>{expert.name}</CardTitle>
              <CardDescription>{expert.category}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>Experience: {expert.experience} years</p>
              <p>Rating: {expert.rating}/5</p>
              <Button asChild className="w-full">
                <Link to={`/experts/${expert._id}`}>View Details</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {pagination?.totalPages > 1 ? (
        <div className="flex items-center justify-between rounded-md border bg-white p-3 text-sm">
          <span>
            Page {pagination.page} of {pagination.totalPages}{" "}
            {isFetching ? "(updating...)" : ""}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Prev
            </Button>
            <Button
              variant="outline"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
