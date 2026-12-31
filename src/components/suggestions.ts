import { type Completion, type CompletionSource, completeAnyWord, ifNotIn } from "@codemirror/autocomplete";
import type { Language } from "@/engine/language";

interface Words {
  /** Names that stand on their own. */
  names: string;
  /** What follows the dot of a known name, such as `Math.`. */
  members: Record<string, string>;
  /** What follows the dot of anything else. Its type is not known. */
  methods: string;
}

/** Only words the engine can run. Local names and most keywords come from the CodeMirror language packages. */
export const words: Record<Language, Words> = {
  typescript: {
    names: "Array Boolean Error Infinity JSON Map Math NaN Number Object Set String console parseFloat parseInt undefined",
    members: {
      console: "log",
      Math: "abs cbrt ceil floor hypot log log10 log2 max min pow random round sign sqrt trunc PI E",
      Number: "isFinite isInteger isNaN parseFloat parseInt MAX_SAFE_INTEGER MIN_SAFE_INTEGER MAX_VALUE POSITIVE_INFINITY NEGATIVE_INFINITY",
      Object: "assign entries freeze fromEntries keys values",
      Array: "from isArray of",
      String: "fromCharCode",
      JSON: "parse stringify",
    },
    methods:
      "length size push pop shift unshift splice slice concat reverse sort fill flat flatMap map filter forEach find findIndex findLast findLastIndex " +
      "some every reduce reduceRight includes indexOf lastIndexOf join at with toSorted toReversed keys values entries get set has add delete clear " +
      "charAt charCodeAt startsWith endsWith substring toUpperCase toLowerCase trim padStart padEnd repeat replace replaceAll split localeCompare toFixed toString",
  },
  python: {
    names: "Counter OrderedDict collections defaultdict deque heapq math",
    members: {
      math: "ceil floor gcd inf isqrt log log2 pi pow sqrt",
      heapq: "heapify heappop heappush heappushpop heapreplace nlargest nsmallest",
      collections: "Counter OrderedDict defaultdict deque",
    },
    methods:
      "append appendleft clear copy count extend index insert pop popleft remove reverse sort get items keys values setdefault update popitem " +
      "add discard union intersection difference symmetric_difference issubset issuperset isdisjoint most_common " +
      "join split strip lstrip rstrip replace find rfind startswith endswith upper lower title capitalize isalpha isdigit isalnum islower isupper isspace zfill format",
  },
  java: {
    names:
      "abstract boolean break byte case catch char class continue default do double else enum extends false final finally float for if implements " +
      "instanceof int interface long new null private public record return short static super switch this throw true try var void while " +
      "ArrayDeque ArrayList Arrays Boolean Character Collections Comparator Deque Double HashMap HashSet IO Integer Iterator LinkedHashMap LinkedHashSet " +
      "LinkedList List Long Map Math Object Objects Optional PriorityQueue Queue Set Stack String StringBuilder System TreeMap TreeSet " +
      "IllegalArgumentException IllegalStateException RuntimeException",
    members: {
      IO: "println print",
      System: "out arraycopy",
      out: "println print printf",
      Math: "abs max min sqrt cbrt pow floor ceil round floorMod floorDiv log log10 hypot signum random PI E",
      Integer: "MAX_VALUE MIN_VALUE parseInt valueOf toString compare max min sum bitCount toBinaryString",
      Long: "MAX_VALUE MIN_VALUE parseLong valueOf toString compare max min sum",
      Double: "MAX_VALUE POSITIVE_INFINITY NEGATIVE_INFINITY parseDouble valueOf compare isNaN",
      Character: "isDigit isLetter isLetterOrDigit isUpperCase isLowerCase isWhitespace toUpperCase toLowerCase getNumericValue",
      String: "valueOf join format",
      Arrays: "toString deepToString sort fill copyOf copyOfRange asList equals stream binarySearch",
      Collections: "sort reverse swap max min frequency nCopies reverseOrder emptyList unmodifiableList addAll",
      List: "of copyOf",
      Set: "of copyOf",
      Map: "of entry Entry copyOf",
      Objects: "equals hash isNull nonNull requireNonNull",
      Comparator: "comparing comparingInt naturalOrder reverseOrder",
      Optional: "of empty ofNullable",
    },
    methods:
      "length size isEmpty get set add addFirst addLast addAll remove removeFirst removeLast removeIf contains containsKey containsValue indexOf lastIndexOf clear " +
      "put putIfAbsent getOrDefault computeIfAbsent merge keySet values entrySet getKey getValue getFirst getLast " +
      "offer poll peek push pop pollFirst pollLast peekFirst peekLast firstKey lastKey floorKey ceilingKey first last floor ceiling " +
      "charAt substring toCharArray split trim startsWith endsWith toUpperCase toLowerCase replace repeat equals compareTo hashCode toString " +
      "append insert reverse deleteCharAt setCharAt setLength iterator hasNext next forEach sort stream",
  },
  go: {
    names:
      "any append bool byte cap clear comparable copy delete error float64 int int64 len make max min new panic rune string " +
      "bits errors fmt heap list maps math slices sort strconv strings unicode",
    members: {
      fmt: "Println Print Printf Sprint Sprintf Sprintln Errorf",
      strings:
        "Builder Contains ContainsRune Count Fields HasPrefix HasSuffix Index Join LastIndex Map Repeat Replace ReplaceAll Split ToLower ToUpper Trim TrimPrefix TrimSpace TrimSuffix",
      strconv: "Itoa Atoi FormatInt ParseInt ParseFloat Quote",
      sort: "Ints Strings Slice SliceStable Sort Search SearchInts Reverse IntSlice StringSlice",
      slices: "Sort SortFunc SortStableFunc BinarySearch Index IndexFunc Contains ContainsFunc Equal Reverse Max Min Clone Insert Delete Sorted Collect",
      maps: "Keys Values Clone Copy Equal",
      math: "Abs Ceil Floor Inf MaxInt MinInt MaxInt64 MinInt64 Max Min Mod Pow Round Sqrt Pi",
      errors: "New Is As Join Unwrap",
      unicode: "IsLetter IsDigit IsUpper IsLower IsSpace IsPunct ToUpper ToLower",
      bits: "OnesCount Len LeadingZeros TrailingZeros",
      heap: "Init Push Pop Fix Remove Interface",
      list: "New List Element",
    },
    methods:
      "Error String Len Less Swap Push Pop WriteString WriteByte WriteRune Reset Value Next Prev Front Back PushBack PushFront Remove MoveToFront MoveToBack InsertBefore InsertAfter",
  },
};

const options = (list: string, type: Completion["type"]): Completion[] => list.split(" ").map((label) => ({ label, type }));

/** Text, comments and places where the learner makes up a new name. */
const elsewhere = [
  "String", "FormatString", "TemplateString", "StringLiteral", "TextBlock", "CharacterLiteral", "Rune",
  "Comment", "LineComment", "BlockComment", "VariableDefinition", "PropertyDefinition", "Definition", "DefName",
];

/** Completes the names and methods of a language. */
export function suggest(language: Language): CompletionSource[] {
  const { names, members, methods } = words[language];
  const own = options(names, "keyword");
  const known = new Map(Object.entries(members).map(([owner, list]) => [owner, options(list, "property")]));
  const others = options(methods, "method");

  const source: CompletionSource = (context) => {
    const dotted = context.matchBefore(/[\w.]*\.\w*/);
    if (dotted) {
      const parts = dotted.text.split(".");
      const owner = parts.at(-2)!;
      // Not the end of a decimal number or of a spread.
      if (/^\d+$/.test(owner) || (owner === "" && parts.length > 2)) return null;
      const from = context.pos - parts.at(-1)!.length;
      return { from, options: known.get(owner) ?? others, validFor: /^\w*$/ };
    }
    const word = context.matchBefore(/\w+/);
    if (!word && !context.explicit) return null;
    return { from: word?.from ?? context.pos, options: own, validFor: /^\w*$/ };
  };
  // The Java package is the only one that does not complete local names itself.
  const local: CompletionSource = async (context) => {
    const found = context.matchBefore(/\.\w*/) ? null : await completeAnyWord(context);
    return found && { ...found, options: found.options.filter((o) => !own.some((k) => k.label === o.label)) };
  };
  return [source, ...(language === "java" ? [local] : [])].map((s) => ifNotIn(elsewhere, s));
}
